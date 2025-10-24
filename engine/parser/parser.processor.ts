import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { Lexer, Token, TokenType } from "../lexer";
import {
    BinaryExpression,
    BooleanLiteral,
    CallExpression,
    CellLiteral,
    CellRangeLiteral,
    Expression,
    Identifier,
    NodeType,
    NumericLiteral,
    RelationalExpression,
    StringLiteral,
    UnaryExpression,
} from "./parser.model";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";

export type ParsedFormula = {
    cellId: CellId;
    expression: Expression;
    dependencies: CellId[];
};

export type ErrorFormula = { error: string };

export type ParserResult = {
    default: ParsedFormula | ErrorFormula;
    primary: ParsedFormula | ErrorFormula;
};

export class Parser {
    private tokens: Token[] = [];
    private dependencies: CellId[] = [];

    private cellId: CellId;
    private hasDefaultFormula: boolean = false;

    public parse(cellId: CellId): ParserResult {
        this.cellId = cellId;

        const formula = SpreadsheetData.get(cellId).formula;
        const parsedFormula = SpreadsheetUtils.parseFormula(formula);

        const defaultFormulaResult = this.parseFormula(
            cellId,
            parsedFormula.default,
        );

        this.hasDefaultFormula = !!defaultFormulaResult;

        const primaryFormulaResult = this.parseFormula(
            cellId,
            parsedFormula.primary,
        );

        return {
            default: defaultFormulaResult,
            primary: primaryFormulaResult,
        };
    }

    private parseFormula(
        cellId: CellId,
        formula?: string,
    ): ParsedFormula | ErrorFormula {
        if (!formula) return undefined;

        this.tokens = new Lexer().tokenize(formula);
        this.dependencies = [];

        try {
            const expression = this.parseExpression();
            const dependencies = this.getUniqueDependencies(this.dependencies);

            return { cellId, expression, dependencies };
        } catch (error) {
            return { error: error.toString() };
        }
    }

    private parseExpression(): Expression {
        return this.parseRelationalExpression();
    }

    private parseRelationalExpression(): Expression {
        let left: Expression = this.parseAdditiveExpression();

        while (
            this.at().type !== TokenType.EOF &&
            this.at().type === TokenType.RelOp &&
            ["==", "!=", ">", ">=", "<", "<="].includes(this.at().value)
        ) {
            const operator = this.next().value;
            const right = this.parseAdditiveExpression();

            left = {
                type: NodeType.RelationalExpression,
                left,
                right,
                operator,
            } as RelationalExpression;
        }

        return left;
    }

    private parseAdditiveExpression(): Expression {
        let left: Expression = this.parseMultiplicativeExpression();

        while (
            this.at().type !== TokenType.EOF &&
            this.at().type === TokenType.BinOp &&
            ["+", "-"].includes(this.at().value)
        ) {
            const operator = this.next().value;
            const right = this.parseMultiplicativeExpression();

            left = {
                type: NodeType.BinaryExpression,
                left,
                right,
                operator,
            } as BinaryExpression;
        }

        return left;
    }

    private parseMultiplicativeExpression(): Expression {
        let left: Expression = this.parseCallExpression();

        while (
            this.at().type !== TokenType.EOF &&
            this.at().type === TokenType.BinOp &&
            ["*", "/", "%"].includes(this.at().value)
        ) {
            const operator = this.next().value;
            const right = this.parseCallExpression();

            left = {
                type: NodeType.BinaryExpression,
                left,
                right,
                operator,
            } as BinaryExpression;
        }

        return left;
    }

    private parseCallExpression(): Expression {
        const result = this.parseCellRangeExpression();

        if (
            result.type === NodeType.Identifier &&
            this.at().type === TokenType.OpenParen
        ) {
            this.expect(TokenType.OpenParen);

            const args = this.parseCallExpressionArgs();

            this.expect(TokenType.CloseParen);

            return {
                type: NodeType.CallExpression,
                identifier: (result as Identifier).value,
                args,
            } as CallExpression;
        }

        return result;
    }

    private parseCallExpressionArgs(): Expression[] {
        const args: Expression[] = [];

        while (this.at().type !== TokenType.CloseParen) {
            const expression: Expression = this.parseExpression();
            args.push(expression);

            if (this.at().type === TokenType.Comma) {
                this.next();
            }
        }

        return args;
    }

    private parseCellRangeExpression(): Expression {
        const left = this.parsePrimaryExpression();

        if (
            left.type === NodeType.CellLiteral &&
            this.at().type === TokenType.Colon
        ) {
            this.next();
            const right = this.parseCellLiteral();

            const dependencies = this.getCellRangeDependencies(
                left as CellLiteral,
                right,
            );
            this.dependencies.push(...dependencies);

            return {
                type: NodeType.CellRangeLiteral,
                left,
                right,
            } as CellRangeLiteral;
        }

        return left;
    }

    private parsePrimaryExpression(): Expression {
        switch (this.at().type) {
            case TokenType.Number:
                return this.parseNumericLiteral();
            case TokenType.Boolean:
                return this.parseBooleanLiteral();
            case TokenType.String:
                return this.parseStringLiteral();
            case TokenType.Identifier:
                return this.parseIdentifier();
            case TokenType.CellLiteral:
                return this.parseCellLiteral();
            case TokenType.BinOp:
            case TokenType.UnOp:
                return this.parseUnaryExpression();
            case TokenType.OpenParen:
                return this.parseParenthesisedExpression();
            default:
                throw new Error(
                    `Unknown token '${TokenType[this.at().type]}' during parsing`,
                );
        }
    }

    private parseNumericLiteral(): Expression {
        const value = this.expect(TokenType.Number).value;
        return {
            type: NodeType.NumericLiteral,
            value: parseFloat(value),
        } as NumericLiteral;
    }

    private parseBooleanLiteral(): Expression {
        const value = this.expect(TokenType.Boolean).value;
        return {
            type: NodeType.BooleanLiteral,
            value: value.toLowerCase() === "true",
        } as BooleanLiteral;
    }

    private parseStringLiteral(): Expression {
        const value = this.expect(TokenType.String).value;
        return { type: NodeType.StringLiteral, value } as StringLiteral;
    }

    private parseIdentifier(): CellLiteral | Identifier {
        const value = this.expect(TokenType.Identifier).value;
        return { type: NodeType.Identifier, value } as Identifier;
    }

    private parseCellLiteral(): CellLiteral {
        const value = this.expect(TokenType.CellLiteral).value;
        const cellLiteral = SpreadsheetUtils.parseCellLiteral(value);

        if (!cellLiteral) {
            throw new Error("Invalid cell literal");
        }

        const { ri, ci, rf, cf } = cellLiteral;

        const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
        if (this.cellId !== cellId || !this.hasDefaultFormula) {
            this.dependencies.push(cellId);
        }

        return {
            type: NodeType.CellLiteral,
            row: { index: ri, fixed: rf },
            col: { index: ci, fixed: cf },
        } as CellLiteral;
    }

    private parseUnaryExpression(): Expression {
        switch (this.at().type) {
            case TokenType.UnOp: {
                const operator = this.expect(TokenType.UnOp).value;

                if (operator !== "!") {
                    throw new Error(`Unknown unary operator '${operator}'`);
                }

                const value = this.parseExpression();

                return {
                    type: NodeType.UnaryExpression,
                    value,
                    operator,
                } as UnaryExpression;
            }
            case TokenType.BinOp: {
                const operator = this.expect(TokenType.BinOp).value;

                if (operator !== "-") {
                    throw new Error(`Unknown binary operator '${operator}'`);
                }

                const value = this.parseExpression();

                return {
                    type: NodeType.UnaryExpression,
                    value,
                    operator,
                } as UnaryExpression;
            }
        }
    }

    private parseParenthesisedExpression(): Expression {
        this.expect(TokenType.OpenParen);
        const expression = this.parseExpression();
        this.expect(TokenType.CloseParen);
        return expression;
    }

    private at(): Token {
        if (this.tokens.length === 0) {
            throw new Error("No more tokens to parse");
        }

        return this.tokens[0];
    }

    private next(): Token {
        if (this.tokens.length === 0) {
            throw new Error("No more tokens to parse");
        }

        return this.tokens.shift()!;
    }

    private expect(type: TokenType): Token {
        if (this.at()?.type !== type) {
            throw new Error(
                `Expected token of type '${type}', got '${this.at()?.type}'`,
            );
        }

        return this.next()!;
    }

    private getCellRangeDependencies(start: CellLiteral, end: CellLiteral) {
        const dependencies: CellId[] = [];

        for (let ri = start.row.index; ri <= end.row.index; ri++) {
            for (let ci = start.col.index; ci <= end.col.index; ci++) {
                const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
                dependencies.push(cellId);
            }
        }

        return dependencies;
    }

    private getUniqueDependencies(dependencies: CellId[]): CellId[] {
        return Array.from(new Set(dependencies)).sort((a, b) =>
            a.localeCompare(b),
        );
    }
}
