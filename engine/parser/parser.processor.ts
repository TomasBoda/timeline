import { Lexer, Token, TokenType } from "@/engine/lexer";
import { Aliases } from "@/hooks/useAliases";
import { Lambdas } from "@/hooks/useLambdas";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { BOOLEAN_TRUE } from "../constants";
import {
    BinaryExpression,
    BooleanLiteral,
    CallExpression,
    CellLiteral,
    CellRangeLiteral,
    CellReference,
    Expression,
    Identifier,
    NodeType,
    NullLiteral,
    NumericLiteral,
    RelationalExpression,
    StringLiteral,
    TimeReference,
    UnaryExpression,
} from "./parser.model";
import { ParserUtils } from "./parser.utils";

export class Parser {
    private lexer: Lexer = new Lexer();
    private tokens: Token[] = [];

    private index: number = 0;

    private currDependencies = new Set<CellId>();
    private prevDependencies = new Set<CellId>();

    private aliases: Aliases;
    private lambdas: Lambdas;

    constructor(aliases: Aliases = new Map(), lambdas: Lambdas = new Map()) {
        this.aliases = aliases;
        this.lambdas = lambdas;
    }

    public parse(formula: string): {
        expression: Expression;
        currDependencies: Set<CellId>;
        prevDependencies: Set<CellId>;
    } {
        this.tokens = this.lexer.tokenize(formula);
        this.index = 0;
        this.currDependencies.clear();
        this.prevDependencies.clear();

        const expression = this.parseExpression();

        return {
            expression,
            currDependencies: this.currDependencies,
            prevDependencies: this.prevDependencies,
        };
    }

    private parseExpression(): Expression {
        return this.parseRelationalExpression();
    }

    private parseRelationalExpression(): Expression {
        let left: Expression = this.parseAdditiveExpression();

        while (this.isRelOp()) {
            const operator = this.next().value;
            const right = this.parseAdditiveExpression();

            left = this.createRelationalExpression(left, right, operator);
        }

        return left;
    }

    private parseAdditiveExpression(): Expression {
        let left: Expression = this.parseMultiplicativeExpression();

        while (this.isAddBinOp()) {
            const operator = this.next().value;
            const right = this.parseMultiplicativeExpression();

            left = this.createBinaryExpression(left, right, operator);
        }

        return left;
    }

    private parseMultiplicativeExpression(): Expression {
        let left: Expression = this.parseCallExpression();

        while (this.isMulBinOp()) {
            const operator = this.next().value;
            const right = this.parseCallExpression();

            left = this.createBinaryExpression(left, right, operator);
        }

        return left;
    }

    private parseCallExpression(): Expression {
        const result = this.parsePrimaryExpression();

        if (
            result.type === NodeType.Identifier &&
            this.at().type === TokenType.OpenParen
        ) {
            this.expect(TokenType.OpenParen);

            const identifier = (result as Identifier).value;
            const args = this.parseCallExpressionArgs();

            this.expect(TokenType.CloseParen);

            if (this.lambdas.has(identifier)) {
                return this.parseLambdaCallExpression(identifier, args);
            }

            return this.createCallExpression(identifier, args);
        }

        return result;
    }

    private parseCallExpressionArgs(): Expression[] {
        const args: Expression[] = [];

        while (this.at().type !== TokenType.CloseParen) {
            const expression = this.parseExpression();
            args.push(expression);

            if (this.at().type === TokenType.Comma) {
                this.next();
            }
        }

        return args;
    }

    private parseLambdaCallExpression(
        identifier: string,
        args: Expression[],
    ): Expression {
        const lambda = this.lambdas.get(identifier);

        if (!lambda) {
            throw new Error(`Unknown lambda '${identifier}'`);
        }

        if (args.length !== lambda.args.length) {
            throw new Error(
                `Invalid number of arguments for lambda '${identifier}'`,
            );
        }

        let body = lambda.body;

        for (let i = 0; i < args.length; i++) {
            body = body.replaceAll(
                lambda.args[i],
                ParserUtils.expressionToString(args[i]),
            );
        }

        const parser = new Parser(this.aliases, this.lambdas);
        const result = parser.parse(body);

        this.currDependencies = new Set([
            ...this.currDependencies,
            ...result.currDependencies,
        ]);

        this.prevDependencies = new Set([
            ...this.prevDependencies,
            ...result.prevDependencies,
        ]);

        return result.expression;
    }

    private parsePrimaryExpression(): Expression {
        switch (this.at().type) {
            case TokenType.Identifier:
                return this.parseIdentifier();
            case TokenType.CellLiteral:
                const cellReference = this.parseCellReference();
                this.generateDependencies(cellReference);
                return cellReference;
            case TokenType.Number:
                return this.parseNumericLiteral();
            case TokenType.Boolean:
                return this.parseBooleanLiteral();
            case TokenType.String:
                return this.parseStringLiteral();
            case TokenType.NullLiteral:
                return this.parseNullLiteral();
            case TokenType.BinOp:
            case TokenType.UnOp:
                return this.parseUnaryExpression();
            case TokenType.OpenParen:
                return this.parseParenthesisedExpression();
            default:
                throw new Error(
                    `Unknown token '${this.at().type}' during parsing`,
                );
        }
    }

    private parseNumericLiteral(): Expression {
        const value = this.expect(TokenType.Number).value;
        const numericValue = parseFloat(value);
        return this.createNumericLiteral(numericValue);
    }

    private parseBooleanLiteral(): Expression {
        const value = this.expect(TokenType.Boolean).value;
        const booleanValue = value.toUpperCase() === BOOLEAN_TRUE;
        return this.createBooleanLiteral(booleanValue);
    }

    private parseStringLiteral(): Expression {
        const value = this.expect(TokenType.String).value;
        return this.createStringLiteral(value);
    }

    private parseNullLiteral(): Expression {
        this.expect(TokenType.NullLiteral);
        return this.createNullLiteral();
    }

    private parseIdentifier(): CellLiteral | CellRangeLiteral | Identifier {
        const value = this.expect(TokenType.Identifier).value;

        if (this.at().type === TokenType.OpenParen) {
            return this.createIdentifier(value);
        }

        const alias = this.aliases.get(value);

        if (!alias) {
            throw new Error(`Unknown alias '${value}'`);
        }

        const cellReference = this.parseCellReference(alias);
        this.generateDependencies(cellReference);
        return cellReference;
    }

    private getAliasedCellReference(): string {
        if (this.at().type === TokenType.Identifier) {
            const identifier = this.expect(TokenType.Identifier).value;
            const alias = this.aliases.get(identifier);

            if (!alias) {
                throw new Error(`Unknown alias '${identifier}'`);
            }

            return alias;
        }

        if (this.at().type === TokenType.CellLiteral) {
            return this.expect(TokenType.CellLiteral).value;
        }

        throw new Error("Invalid cell reference");
    }

    private parseCellReference(
        aliasedCellReference?: string,
    ): CellLiteral | CellRangeLiteral {
        const startCell =
            aliasedCellReference ?? this.expect(TokenType.CellLiteral).value;

        if (this.at().type === TokenType.Colon) {
            this.expect(TokenType.Colon);
            const endCell = this.getAliasedCellReference();

            if (this.at().type === TokenType.OpenBracket) {
                this.expect(TokenType.OpenBracket);
                const startTime =
                    this.at().type === TokenType.Colon
                        ? undefined
                        : this.parseExpression();

                if (this.at().type === TokenType.Colon) {
                    this.expect(TokenType.Colon);
                    const endTime = this.parseExpression();
                    this.expect(TokenType.CloseBracket);

                    return this.createCellRangeLiteral(
                        this.createCellReference(startCell as CellId),
                        this.createCellReference(endCell as CellId),
                        this.createTimeReference(startTime, endTime),
                    );
                }

                this.expect(TokenType.CloseBracket);

                return this.createCellRangeLiteral(
                    this.createCellReference(startCell as CellId),
                    this.createCellReference(endCell as CellId),
                    this.createTimeReference(startTime),
                );
            }

            return this.createCellRangeLiteral(
                this.createCellReference(startCell as CellId),
                this.createCellReference(endCell as CellId),
            );
        } else if (this.at().type === TokenType.OpenBracket) {
            this.expect(TokenType.OpenBracket);
            const startTime =
                this.at().type === TokenType.Colon
                    ? undefined
                    : this.parseExpression();

            if (this.at().type === TokenType.Colon) {
                this.expect(TokenType.Colon);
                const endTime = this.parseExpression();
                this.expect(TokenType.CloseBracket);

                return this.createCellLiteral(
                    this.createCellReference(startCell as CellId),
                    this.createTimeReference(startTime, endTime),
                );
            }

            this.expect(TokenType.CloseBracket);

            return this.createCellLiteral(
                this.createCellReference(startCell as CellId),
                this.createTimeReference(startTime),
            );
        }

        return this.createCellLiteral(
            this.createCellReference(startCell as CellId),
        );
    }

    private parseUnaryExpression(): Expression {
        switch (this.at().type) {
            case TokenType.UnOp: {
                const operator = this.expect(TokenType.UnOp).value;

                if (operator !== "!") {
                    throw new Error(`Unknown unary operator '${operator}'`);
                }

                const value = this.parseExpression();
                return this.createUnaryExpression(value, operator);
            }
            case TokenType.BinOp: {
                const operator = this.expect(TokenType.BinOp).value;

                if (operator !== "-") {
                    throw new Error(`Unknown binary operator '${operator}'`);
                }

                const value = this.parseExpression();
                return this.createUnaryExpression(value, operator);
            }
            default:
                throw new Error(
                    `Unknown token '${this.at().type}' during parsing`,
                );
        }
    }

    private parseParenthesisedExpression(): Expression {
        this.expect(TokenType.OpenParen);
        const expression = this.parseExpression();
        this.expect(TokenType.CloseParen);
        return expression;
    }

    // utilities

    private at(): Token {
        if (this.index > this.tokens.length - 1) {
            throw new Error("No more tokens to parse");
        }

        return this.tokens[this.index];
    }

    private next(): Token {
        if (this.index > this.tokens.length - 1) {
            throw new Error("No more tokens to parse");
        }

        const value = this.at();
        this.index++;
        return value;
    }

    private expect(type: TokenType): Token {
        if (this.at()?.type !== type) {
            throw new Error(
                `Expected token of type '${type}', got '${this.at()?.type}'`,
            );
        }

        return this.next()!;
    }

    // dependency utilities

    private generateDependencies(
        cellReference: CellLiteral | CellRangeLiteral,
    ) {
        switch (cellReference.type) {
            case NodeType.CellLiteral:
                return this.generateCellLiteralDependencies(cellReference);
            case NodeType.CellRangeLiteral:
                return this.generateCellRangeLiteralDependencies(cellReference);
        }
    }

    private generateCellLiteralDependencies(cellLiteral: CellLiteral) {
        if (!!cellLiteral.time) {
            this.prevDependencies.add(cellLiteral.value.id);
        } else {
            this.currDependencies.add(cellLiteral.value.id);
        }
    }

    private generateCellRangeLiteralDependencies(
        cellRangeLiteral: CellRangeLiteral,
    ) {
        const { left, right } = cellRangeLiteral;
        const dependencies = new Set<CellId>();

        for (let ri = left.coords.ri; ri <= right.coords.ri; ri++) {
            for (let ci = left.coords.ci; ci <= right.coords.ci; ci++) {
                const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
                dependencies.add(cellId);
            }
        }

        if (!!cellRangeLiteral.time) {
            this.prevDependencies = new Set([
                ...this.prevDependencies,
                ...dependencies,
            ]);
        } else {
            this.currDependencies = new Set([
                ...this.currDependencies,
                ...dependencies,
            ]);
        }
    }

    // AST node factory utilities

    private createIdentifier(value: string): Identifier {
        return {
            type: NodeType.Identifier,
            value,
        };
    }

    private createCellReference(id: CellId): CellReference {
        const coords = SpreadsheetUtils.parseCellLiteral(id)!;
        const cellId = SpreadsheetUtils.cellCoordsToId(coords);

        if (!coords) {
            throw new Error(`Invalid cell reference '${id}'`);
        }

        return { id: cellId, coords };
    }

    private createTimeReference(
        start?: Expression,
        end?: Expression,
    ): TimeReference {
        return { start, end };
    }

    private createCellLiteral(
        value: CellReference,
        time?: TimeReference,
    ): CellLiteral {
        return {
            type: NodeType.CellLiteral,
            value,
            time,
        };
    }

    private createCellRangeLiteral(
        left: CellReference,
        right: CellReference,
        time?: TimeReference,
    ): CellRangeLiteral {
        if (
            left.coords.ri > right.coords.ri ||
            left.coords.ci > right.coords.ci
        ) {
            throw new Error("Invalid order of cells in cell range");
        }

        return {
            type: NodeType.CellRangeLiteral,
            left,
            right,
            time,
        };
    }

    private createNumericLiteral(value: number): NumericLiteral {
        return {
            type: NodeType.NumericLiteral,
            value,
        };
    }

    private createBooleanLiteral(value: boolean): BooleanLiteral {
        return {
            type: NodeType.BooleanLiteral,
            value,
        };
    }

    private createStringLiteral(value: string): StringLiteral {
        return {
            type: NodeType.StringLiteral,
            value,
        };
    }

    private createNullLiteral(): NullLiteral {
        return {
            type: NodeType.NullLiteral,
            value: null,
        };
    }

    private createBinaryExpression(
        left: Expression,
        right: Expression,
        operator: string,
    ): BinaryExpression {
        return {
            type: NodeType.BinaryExpression,
            left,
            right,
            operator,
        };
    }

    private createUnaryExpression(
        value: Expression,
        operator: string,
    ): UnaryExpression {
        return {
            type: NodeType.UnaryExpression,
            value,
            operator,
        };
    }

    private createRelationalExpression(
        left: Expression,
        right: Expression,
        operator: string,
    ): RelationalExpression {
        return {
            type: NodeType.RelationalExpression,
            left,
            right,
            operator,
        };
    }

    private createCallExpression(
        identifier: string,
        args: Expression[],
    ): CallExpression {
        return {
            type: NodeType.CallExpression,
            identifier,
            args,
        };
    }

    // operator utilities

    private isRelOp() {
        const token = this.at();

        return (
            token.type === TokenType.RelOp &&
            ["==", "!=", ">", ">=", "<", "<="].includes(token.value)
        );
    }

    private isAddBinOp() {
        const token = this.at();

        return (
            token.type === TokenType.BinOp && ["+", "-"].includes(token.value)
        );
    }

    private isMulBinOp() {
        const token = this.at();

        return (
            token.type === TokenType.BinOp &&
            ["*", "/", "%"].includes(token.value)
        );
    }
}
