import { CellCoords, CellId } from "@/screens/spreadsheet/spreadsheet.model";

export enum NodeType {
    Identifier = "Identifier",
    CellLiteral = "CellLiteral",
    CellRangeLiteral = "CellRangeLiteral",

    NumericLiteral = "NumericLiteral",
    BooleanLiteral = "BooleanLiteral",
    StringLiteral = "StringLiteral",
    NullLiteral = "NullLiteral",

    RelationalExpression = "RelationalExpression",
    BinaryExpression = "BinaryExpression",
    UnaryExpression = "UnaryExpression",

    CallExpression = "CallExpression",
}

export interface Expression {
    type: NodeType;
}

export interface Identifier extends Expression {
    type: NodeType.Identifier;
    value: string;
}

export interface CellReference {
    id: CellId;
    coords: CellCoords;
}

export interface TimeReference {
    start?: Expression;
    end?: Expression;
}

export interface CellLiteral extends Expression {
    type: NodeType.CellLiteral;
    value: CellReference;
    time?: TimeReference;
}

export interface CellRangeLiteral extends Expression {
    type: NodeType.CellRangeLiteral;
    left: CellReference;
    right: CellReference;
    time?: TimeReference;
}

export interface NumericLiteral extends Expression {
    type: NodeType.NumericLiteral;
    value: number;
}

export interface BooleanLiteral extends Expression {
    type: NodeType.BooleanLiteral;
    value: boolean;
}

export interface StringLiteral extends Expression {
    type: NodeType.StringLiteral;
    value: string;
}

export interface NullLiteral extends Expression {
    type: NodeType.NullLiteral;
    value: null;
}

export interface BinaryExpression extends Expression {
    type: NodeType.BinaryExpression;
    left: Expression;
    right: Expression;
    operator: string;
}

export interface UnaryExpression extends Expression {
    type: NodeType.UnaryExpression;
    value: Expression;
    operator: string;
}

export interface RelationalExpression extends Expression {
    type: NodeType.RelationalExpression;
    left: Expression;
    right: Expression;
    operator: string;
}

export interface CallExpression extends Expression {
    type: NodeType.CallExpression;
    identifier: string;
    args: Expression[];
}
