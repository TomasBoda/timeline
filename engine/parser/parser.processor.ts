import { Lexer, Token, TokenType } from "@/engine/lexer";
import { Aliases } from "@/hooks/spreadsheet/useAliases";
import { Lambdas } from "@/hooks/spreadsheet/useLambdas";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { BOOLEAN_TRUE } from "../constants";
import {
    CellLiteral,
    CellRangeLiteral,
    Expression,
    Identifier,
    NodeType,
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

    /**
     * Parses the given formula and returns the parsed expression and dependencies
     * @param formula formula to parse
     * @returns parsed expression and dependencies
     */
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

    /** Parses a relational expression */
    private parseRelationalExpression(): Expression {
        let left: Expression = this.parseAdditiveExpression();

        while (this.isRelOp()) {
            const operator = this.next().value;
            const right = this.parseAdditiveExpression();

            left = ParserUtils.createRelationalExpression(
                left,
                right,
                operator,
            );
        }

        return left;
    }

    /** Parses an additive binary expression */
    private parseAdditiveExpression(): Expression {
        let left: Expression = this.parseMultiplicativeExpression();

        while (this.isAddBinOp()) {
            const operator = this.next().value;
            const right = this.parseMultiplicativeExpression();

            left = ParserUtils.createBinaryExpression(left, right, operator);
        }

        return left;
    }

    /** Parses a multiplicative binary expression */
    private parseMultiplicativeExpression(): Expression {
        let left: Expression = this.parseCallExpression();

        while (this.isMulBinOp()) {
            const operator = this.next().value;
            const right = this.parseCallExpression();

            left = ParserUtils.createBinaryExpression(left, right, operator);
        }

        return left;
    }

    /** Parses a call expression */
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

            return ParserUtils.createCallExpression(identifier, args);
        }

        return result;
    }

    /** Parses the arguments of a call expression */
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

    /** Parses a lambda call expression */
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

    /** Parses a primary expression */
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

    /** Parses a numeric literal */
    private parseNumericLiteral(): Expression {
        const value = this.expect(TokenType.Number).value;
        const numericValue = parseFloat(value);
        return ParserUtils.createNumericLiteral(numericValue);
    }

    /** Parses a boolean literal */
    private parseBooleanLiteral(): Expression {
        const value = this.expect(TokenType.Boolean).value;
        const booleanValue = value.toUpperCase() === BOOLEAN_TRUE;
        return ParserUtils.createBooleanLiteral(booleanValue);
    }

    /** Parses a string literal */
    private parseStringLiteral(): Expression {
        const value = this.expect(TokenType.String).value;
        return ParserUtils.createStringLiteral(value);
    }

    /** Parses a null literal */
    private parseNullLiteral(): Expression {
        this.expect(TokenType.NullLiteral);
        return ParserUtils.createNullLiteral();
    }

    /** Parses an identifier */
    private parseIdentifier(): CellLiteral | CellRangeLiteral | Identifier {
        const value = this.expect(TokenType.Identifier).value;

        if (this.at().type === TokenType.OpenParen) {
            return ParserUtils.createIdentifier(value);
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

    /** Parses a cell reference */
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

                    return ParserUtils.createCellRangeLiteral(
                        ParserUtils.createCellReference(startCell as CellId),
                        ParserUtils.createCellReference(endCell as CellId),
                        ParserUtils.createTimeReference(startTime, endTime),
                    );
                }

                this.expect(TokenType.CloseBracket);

                return ParserUtils.createCellRangeLiteral(
                    ParserUtils.createCellReference(startCell as CellId),
                    ParserUtils.createCellReference(endCell as CellId),
                    ParserUtils.createTimeReference(startTime),
                );
            }

            return ParserUtils.createCellRangeLiteral(
                ParserUtils.createCellReference(startCell as CellId),
                ParserUtils.createCellReference(endCell as CellId),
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

                return ParserUtils.createCellLiteral(
                    ParserUtils.createCellReference(startCell as CellId),
                    ParserUtils.createTimeReference(startTime, endTime),
                );
            }

            this.expect(TokenType.CloseBracket);

            return ParserUtils.createCellLiteral(
                ParserUtils.createCellReference(startCell as CellId),
                ParserUtils.createTimeReference(startTime),
            );
        }

        return ParserUtils.createCellLiteral(
            ParserUtils.createCellReference(startCell as CellId),
        );
    }

    /** Parses a unary expression */
    private parseUnaryExpression(): Expression {
        switch (this.at().type) {
            case TokenType.UnOp: {
                const operator = this.expect(TokenType.UnOp).value;

                if (operator !== "!") {
                    throw new Error(`Unknown unary operator '${operator}'`);
                }

                const value = this.parseExpression();
                return ParserUtils.createUnaryExpression(value, operator);
            }
            case TokenType.BinOp: {
                const operator = this.expect(TokenType.BinOp).value;

                if (operator !== "-") {
                    throw new Error(`Unknown binary operator '${operator}'`);
                }

                const value = this.parseExpression();
                return ParserUtils.createUnaryExpression(value, operator);
            }
            default:
                throw new Error(
                    `Unknown token '${this.at().type}' during parsing`,
                );
        }
    }

    /** Parses a parenthesised expression */
    private parseParenthesisedExpression(): Expression {
        this.expect(TokenType.OpenParen);
        const expression = this.parseExpression();
        this.expect(TokenType.CloseParen);
        return expression;
    }

    /** Retrieves the current token */
    private at(): Token {
        if (this.index > this.tokens.length - 1) {
            throw new Error("No more tokens to parse");
        }

        return this.tokens[this.index];
    }

    /** Advances the index to the next token and returns the previous token */
    private next(): Token {
        if (this.index > this.tokens.length - 1) {
            throw new Error("No more tokens to parse");
        }

        const value = this.at();
        this.index++;
        return value;
    }

    /** Expects a token of the given type, returns it and advances the index */
    private expect(type: TokenType): Token {
        if (this.at()?.type !== type) {
            throw new Error(
                `Expected token of type '${type}', got '${this.at()?.type}'`,
            );
        }

        return this.next()!;
    }

    /** Generates dependencies for the given cell reference or cell range */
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

    /** Generates dependencies for a cell literal */
    private generateCellLiteralDependencies(cellLiteral: CellLiteral) {
        if (!!cellLiteral.time) {
            this.prevDependencies.add(cellLiteral.value.id);
        } else {
            this.currDependencies.add(cellLiteral.value.id);
        }
    }

    /** Generates dependencies for a cell range literal */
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

    /** Checks if the current token is a relational operator */
    private isRelOp() {
        const token = this.at();

        return (
            token.type === TokenType.RelOp &&
            ["==", "!=", ">", ">=", "<", "<="].includes(token.value)
        );
    }

    /** Checks if the current token is an additive binary operator */
    private isAddBinOp() {
        const token = this.at();

        return (
            token.type === TokenType.BinOp && ["+", "-"].includes(token.value)
        );
    }

    /** Checks if the current token is a multiplicative binary operator */
    private isMulBinOp() {
        const token = this.at();

        return (
            token.type === TokenType.BinOp &&
            ["*", "/", "%"].includes(token.value)
        );
    }
}
