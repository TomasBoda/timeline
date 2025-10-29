import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { Lexer, Token, TokenType } from "@/engine/lexer";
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

export type FormulaResult = ParsedFormula | ErrorFormula;

export type ParserResult = {
    default: FormulaResult;
    primary: FormulaResult;
};

export class Parser {
    private lexer: Lexer = new Lexer();

    private tokens: Token[] = [];
    private dependencies: Set<CellId> = new Set();

    private cellId: CellId;
    private hasDefaultFormula: boolean = false;

    public parse(cellId: CellId): ParserResult {
        this.cellId = cellId;

        const formula = SpreadsheetData.get(cellId).formula;
        const { default: defaultFormula, primary: primaryFormula } =
            SpreadsheetUtils.parseFormula(formula);

        this.hasDefaultFormula = !!defaultFormula;

        const defaultFormulaResult = defaultFormula
            ? this.parseFormula(cellId, defaultFormula)
            : undefined;

        const primaryFormulaResult = primaryFormula
            ? this.parseFormula(cellId, primaryFormula)
            : undefined;

        return {
            default: defaultFormulaResult,
            primary: primaryFormulaResult,
        };
    }

    private parseFormula(cellId: CellId, formula: string): FormulaResult {
        this.tokens = this.lexer.tokenize(formula);
        this.dependencies.clear();

        try {
            const expression = this.parseExpression();
            const dependencies = this.getSortedDependencyArray();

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
        const result = this.parseCellRangeExpression();

        if (
            result.type === NodeType.Identifier &&
            this.at().type === TokenType.OpenParen
        ) {
            this.expect(TokenType.OpenParen);

            const identifier = (result as Identifier).value;
            const args = this.parseCallExpressionArgs();

            this.expect(TokenType.CloseParen);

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

    private parseCellRangeExpression(): Expression {
        const result = this.parsePrimaryExpression();

        if (
            result.type === NodeType.CellLiteral &&
            this.at().type === TokenType.Colon
        ) {
            this.expect(TokenType.Colon);

            const left = result as CellLiteral;
            const right = this.parseCellLiteral();

            if (
                left.row.index > right.row.index ||
                left.col.index > right.col.index
            ) {
                throw new Error("Invalid order of cells in cell range");
            }

            const dependencies = this.getCellRangeDependencies(left, right);
            this.dependencies.union(dependencies);

            return this.createCellRangeLiteral(left, right);
        }

        return result;
    }

    private parsePrimaryExpression(): Expression {
        switch (this.at().type) {
            case TokenType.Identifier:
                return this.parseIdentifier();
            case TokenType.CellLiteral:
                return this.parseCellLiteral();
            case TokenType.Number:
                return this.parseNumericLiteral();
            case TokenType.Boolean:
                return this.parseBooleanLiteral();
            case TokenType.String:
                return this.parseStringLiteral();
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
        const numericValue = parseFloat(value);
        return this.createNumericLiteral(numericValue);
    }

    private parseBooleanLiteral(): Expression {
        const value = this.expect(TokenType.Boolean).value;
        const booleanValue = value.toUpperCase() === "TRUE";
        return this.createBooleanLiteral(booleanValue);
    }

    private parseStringLiteral(): Expression {
        const value = this.expect(TokenType.String).value;
        return this.createStringLiteral(value);
    }

    private parseIdentifier(): CellLiteral | Identifier {
        const value = this.expect(TokenType.Identifier).value;
        return this.createIdentifier(value);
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
            this.dependencies.add(cellId);
        }

        return this.createCellLiteral(ri, ci, rf, cf);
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

    private getNormalizedCellRange(
        left: CellLiteral,
        right: CellLiteral,
    ): { left: CellLiteral; right: CellLiteral } {
        const riStart = Math.min(left.row.index, right.row.index);
        const riEnd = Math.max(left.row.index, right.row.index);
        const ciStart = Math.min(left.col.index, right.col.index);
        const ciEnd = Math.max(left.col.index, right.col.index);

        const leftCellLiteral = this.createCellLiteral(
            riStart,
            ciStart,
            false,
            false,
        );
        const rightCellLiteral = this.createCellLiteral(
            riEnd,
            ciEnd,
            false,
            false,
        );

        return { left: leftCellLiteral, right: rightCellLiteral };
    }

    // AST node factory utilities

    private createIdentifier(value: string): Identifier {
        return {
            type: NodeType.Identifier,
            value,
        };
    }

    private createCellLiteral(
        ri: number,
        ci: number,
        rf: boolean,
        cf: boolean,
    ): CellLiteral {
        return {
            type: NodeType.CellLiteral,
            row: { index: ri, fixed: rf },
            col: { index: ci, fixed: cf },
        };
    }

    private createCellRangeLiteral(
        left: CellLiteral,
        right: CellLiteral,
    ): CellRangeLiteral {
        return {
            type: NodeType.CellRangeLiteral,
            left,
            right,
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

    // dependency utilities

    private getCellRangeDependencies(start: CellLiteral, end: CellLiteral) {
        const dependencies: Set<CellId> = new Set();

        for (let ri = start.row.index; ri <= end.row.index; ri++) {
            for (let ci = start.col.index; ci <= end.col.index; ci++) {
                const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
                dependencies.add(cellId);
            }
        }

        return dependencies;
    }

    private getSortedDependencyArray(): CellId[] {
        return Array.from(this.dependencies).sort((a, b) => a.localeCompare(b));
    }
}
