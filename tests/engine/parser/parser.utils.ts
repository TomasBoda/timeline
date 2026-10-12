import {
    BinaryExpression,
    BooleanLiteral,
    CallExpression,
    CellLiteral,
    CellRangeLiteral,
    CellReference,
    Expression,
    NodeType,
    NullLiteral,
    NumericLiteral,
    Parser,
    RelationalExpression,
    StringLiteral,
    TimeReference,
    UnaryExpression,
} from "@/core/spreadsheet-engine/parser";
import { DEFAULT_SHEET } from "@/core/constants";
import { CellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { Aliases } from "@/hooks/spreadsheet/useAliases";
import { Lambdas } from "@/hooks/spreadsheet/useLambdas";

export const expectParse = (
    formula: string,
    expression: Expression,
    aliases?: Aliases,
    lambdas?: Lambdas,
) => {
    const parser = new Parser(aliases, lambdas);
    const { expression: actualExpression } = parser.parse(formula);
    expect(actualExpression).toEqual(expression);
};

export const NUMERIC_LITERAL = (value: number): NumericLiteral => {
    return {
        type: NodeType.NumericLiteral,
        value,
    };
};

export const BOOLEAN_LITERAL = (value: boolean): BooleanLiteral => {
    return {
        type: NodeType.BooleanLiteral,
        value,
    };
};

export const STRING_LITERAL = (value: string): StringLiteral => {
    return {
        type: NodeType.StringLiteral,
        value,
    };
};

export const NULL_LITERAL = (): NullLiteral => {
    return {
        type: NodeType.NullLiteral,
        value: null,
    };
};

export const CELL_LITERAL = (
    value: CellReference,
    time?: TimeReference,
): CellLiteral => {
    return {
        type: NodeType.CellLiteral,
        value,
        time,
    };
};

export const CELL_RANGE_LITERAL = (
    left: CellReference,
    right: CellReference,
    time?: TimeReference,
): CellRangeLiteral => {
    return {
        type: NodeType.CellRangeLiteral,
        left,
        right,
        time,
    };
};

export const CELL_REFERENCE = (
    id: CellId,
    sheet: string = DEFAULT_SHEET,
): CellReference => {
    return {
        id,
        sheet,
        coords: SpreadsheetUtils.parseCellLiteral(id)!,
    };
};

export const TIME_REFERENCE = (
    start?: Expression,
    end?: Expression,
): TimeReference => {
    return {
        start,
        end,
    };
};

export const BINARY_EXPRESSION = (
    operator: string,
    left: Expression,
    right: Expression,
): BinaryExpression => {
    return {
        type: NodeType.BinaryExpression,
        left,
        right,
        operator,
    };
};

export const UNARY_EXPRESSION = (
    operator: string,
    value: Expression,
): UnaryExpression => {
    return {
        type: NodeType.UnaryExpression,
        operator,
        value,
    };
};

export const RELATIONAL_EXPRESSION = (
    operator: string,
    left: Expression,
    right: Expression,
): RelationalExpression => {
    return {
        type: NodeType.RelationalExpression,
        left,
        right,
        operator,
    };
};

export const CALL_EXPRESSION = (
    identifier: string,
    args: Expression[],
): CallExpression => {
    return {
        type: NodeType.CallExpression,
        identifier,
        args,
    };
};
