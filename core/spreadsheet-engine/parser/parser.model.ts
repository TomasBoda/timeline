import { CellCoords, CellId } from "@/core/types";

/** Types of nodes in the parser */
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

/** Generic expression in the parser */
export interface Expression {
    /** Type of the expression */
    type: NodeType;
}

/** Identifier expression in the parser */
export interface Identifier extends Expression {
    type: NodeType.Identifier;
    /** Value of the identifier */
    value: string;
}

/** Cell reference in the parser */
export interface CellReference {
    /** ID of the cell reference inside its sheet (e.g. A1) */
    id: CellId;
    /** Name of the sheet the cell reference points to */
    sheet: string;
    /** Coordinates of the cell reference */
    coords: CellCoords;
}

/** Time reference in the parser */
export interface TimeReference {
    /** Start index expression of the time reference */
    start?: Expression;
    /** End index expression of the time reference */
    end?: Expression;
}

/** Cell literal expression in the parser */
export interface CellLiteral extends Expression {
    type: NodeType.CellLiteral;
    /** Value of the cell literal */
    value: CellReference;
    /** Time reference of the cell literal */
    time?: TimeReference;
}

/** Cell range literal expression in the parser */
export interface CellRangeLiteral extends Expression {
    type: NodeType.CellRangeLiteral;
    /** Left cell reference of the cell range literal */
    left: CellReference;
    /** Right cell reference of the cell range literal */
    right: CellReference;
    /** Time reference of the cell range literal */
    time?: TimeReference;
}

/** Numeric literal expression in the parser */
export interface NumericLiteral extends Expression {
    type: NodeType.NumericLiteral;
    /** Value of the numeric literal */
    value: number;
}

/** Boolean literal expression in the parser */
export interface BooleanLiteral extends Expression {
    type: NodeType.BooleanLiteral;
    /** Value of the boolean literal */
    value: boolean;
}

/** String literal expression in the parser */
export interface StringLiteral extends Expression {
    type: NodeType.StringLiteral;
    /** Value of the string literal */
    value: string;
}

/** Null literal expression in the parser */
export interface NullLiteral extends Expression {
    type: NodeType.NullLiteral;
    value: null;
}

/** Binary expression in the parser */
export interface BinaryExpression extends Expression {
    type: NodeType.BinaryExpression;
    /** Left expression of the binary expression */
    left: Expression;
    /** Right expression of the binary expression */
    right: Expression;
    /** Operator of the binary expression */
    operator: string;
}

/** Unary expression in the parser */
export interface UnaryExpression extends Expression {
    type: NodeType.UnaryExpression;
    /** Value of the unary expression */
    value: Expression;
    /** Operator of the unary expression */
    operator: string;
}

/** Relational expression in the parser */
export interface RelationalExpression extends Expression {
    type: NodeType.RelationalExpression;
    /** Left expression of the relational expression */
    left: Expression;
    /** Right expression of the relational expression */
    right: Expression;
    /** Operator of the relational expression */
    operator: string;
}

/** Call expression in the parser */
export interface CallExpression extends Expression {
    type: NodeType.CallExpression;
    /** Identifier of the call expression */
    identifier: string;
    /** Arguments of the call expression */
    args: Expression[];
}
