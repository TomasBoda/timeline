import { Lexer, Token, TokenType } from "@/core/spreadsheet-engine/lexer";
import { DEFAULT_SHEET } from "@/core/constants";
import { CellId, SheetCellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { Aliases } from "@/hooks/spreadsheet/useAliases";
import { Lambdas } from "@/hooks/spreadsheet/useLambdas";
import { BOOLEAN_TRUE } from "../constants";
import {
    CellLiteral,
    CellRangeLiteral,
    Expression,
    Identifier,
    NodeType,
    TimeReference,
} from "./parser.model";
import { ParserUtils } from "./parser.utils";

/** Cell ID together with the name of the sheet it belongs to */
type QualifiedCell = { sheet: string; id: CellId };

export class Parser {
    private lexer: Lexer = new Lexer();
    private tokens: Token[] = [];

    private index: number = 0;

    private currDependencies = new Set<SheetCellId>();
    private prevDependencies = new Set<SheetCellId>();

    private aliases: Aliases;
    private lambdas: Lambdas;
    private sheet: string;
    private sheets?: string[];

    /**
     * @param aliases cell aliases
     * @param lambdas lambda functions
     * @param sheet sheet that references without the sheet prefix point to
     * @param sheets existing sheets (if provided, sheet references are validated against them)
     */
    constructor(
        aliases: Aliases = new Map(),
        lambdas: Lambdas = new Map(),
        sheet: string = DEFAULT_SHEET,
        sheets?: string[],
    ) {
        this.aliases = aliases;
        this.lambdas = lambdas;
        this.sheet = sheet;
        this.sheets = sheets;
    }

    /**
     * Parses the given formula and returns the parsed expression and dependencies
     * @param formula formula to parse
     * @returns parsed expression and dependencies
     */
    public parse(formula: string): {
        expression: Expression;
        currDependencies: Set<SheetCellId>;
        prevDependencies: Set<SheetCellId>;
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

        const parser = new Parser(
            this.aliases,
            this.lambdas,
            this.sheet,
            this.sheets,
        );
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
            case TokenType.Sheet: {
                const cellReference = this.parseCellReference(
                    this.parseQualifiedCell(),
                );
                this.generateDependencies(cellReference);
                return cellReference;
            }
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

        const cellReference = this.parseCellReference(this.getAlias(value));
        this.generateDependencies(cellReference);
        return cellReference;
    }

    /** Resolves an alias into a sheet-qualified cell */
    private getAlias(identifier: string): QualifiedCell {
        const alias = this.aliases.get(identifier);

        if (!alias) {
            throw new Error(`Unknown alias '${identifier}'`);
        }

        const { sheet, cellId } = SpreadsheetUtils.parseSheetCellId(alias);

        return {
            sheet: sheet === undefined ? this.sheet : this.resolveSheet(sheet),
            id: cellId,
        };
    }

    /** Resolves a sheet name written in the formula into its canonical name */
    private resolveSheet(name: string): string {
        if (!this.sheets) return name;

        const sheet = SpreadsheetUtils.resolveSheetName(name, this.sheets);

        if (!sheet) {
            throw new Error(`Unknown sheet '${name}'`);
        }

        return sheet;
    }

    /** Parses a cell literal with an optional sheet prefix (e.g. A1, "Sheet Name"!A1) */
    private parseQualifiedCell(): QualifiedCell {
        let sheet = this.sheet;

        if (this.at().type === TokenType.Sheet) {
            sheet = this.resolveSheet(this.expect(TokenType.Sheet).value);
        }

        const id = this.expect(TokenType.CellLiteral).value as CellId;
        return { sheet, id };
    }

    /** Parses the end cell of a cell range (cell literal or alias) */
    private getAliasedCellReference(startSheet: string): QualifiedCell {
        if (this.at().type === TokenType.Identifier) {
            const identifier = this.expect(TokenType.Identifier).value;
            return this.getAlias(identifier);
        }

        if (this.at().type === TokenType.CellLiteral) {
            const id = this.expect(TokenType.CellLiteral).value as CellId;
            return { sheet: startSheet, id };
        }

        if (this.at().type === TokenType.Sheet) {
            return this.parseQualifiedCell();
        }

        throw new Error("Invalid cell reference");
    }

    /** Parses a cell reference */
    private parseCellReference(
        startCell: QualifiedCell,
    ): CellLiteral | CellRangeLiteral {
        const start = ParserUtils.createCellReference(
            startCell.id,
            startCell.sheet,
        );

        if (this.at().type === TokenType.Colon) {
            this.expect(TokenType.Colon);
            const endCell = this.getAliasedCellReference(startCell.sheet);
            const end = ParserUtils.createCellReference(
                endCell.id,
                endCell.sheet,
            );

            return ParserUtils.createCellRangeLiteral(
                start,
                end,
                this.parseTimeReference(),
            );
        }

        return ParserUtils.createCellLiteral(start, this.parseTimeReference());
    }

    /** Parses an optional time reference (e.g. [-1], [-1:-5], [:-5]) */
    private parseTimeReference(): TimeReference | undefined {
        if (this.at().type !== TokenType.OpenBracket) return undefined;

        this.expect(TokenType.OpenBracket);

        const startTime =
            this.at().type === TokenType.Colon
                ? undefined
                : this.parseExpression();

        if (this.at().type === TokenType.Colon) {
            this.expect(TokenType.Colon);
            const endTime = this.parseExpression();
            this.expect(TokenType.CloseBracket);
            return ParserUtils.createTimeReference(startTime, endTime);
        }

        this.expect(TokenType.CloseBracket);
        return ParserUtils.createTimeReference(startTime);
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
        const { id, sheet } = cellLiteral.value;
        const cellId = SpreadsheetUtils.toSheetCellId(sheet, id);

        if (!!cellLiteral.time) {
            this.prevDependencies.add(cellId);
        } else {
            this.currDependencies.add(cellId);
        }
    }

    /** Generates dependencies for a cell range literal */
    private generateCellRangeLiteralDependencies(
        cellRangeLiteral: CellRangeLiteral,
    ) {
        const { left, right } = cellRangeLiteral;
        const dependencies = new Set<SheetCellId>();

        for (let ri = left.coords.ri; ri <= right.coords.ri; ri++) {
            for (let ci = left.coords.ci; ci <= right.coords.ci; ci++) {
                const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
                dependencies.add(
                    SpreadsheetUtils.toSheetCellId(left.sheet, cellId),
                );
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
