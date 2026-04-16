/** Data types of values in the runtime */
export enum ValueType {
    Number = "Number",
    Boolean = "Boolean",
    String = "String",
    Range = "Range",

    Point = "Point",
    CategoricalCoord = "CategoricalCoord",
    Scale = "Scale",
    Shape = "Shape",

    Null = "Null",
    Error = "Error",
}

/** Type of a runtime number value */
export type NumberType = number;

/** Type of a runtime boolean value */
export type BooleanType = boolean;

/** Type of a runtime string value */
export type StringType = string;

/** Type of a runtime range value */
export type RangeType = Value[];

/** Type of a runtime point value */
export type PointType = {
    x: number | CategoricalCoord;
    y: number | CategoricalCoord;
};

/** Type of a runtime categorical coordinate value */
export type CategoricalCoord = [string, number] | [number, string];

/** Type of a runtime scale value */
export type ScaleType = any;

/** Type of a runtime shape value */
export type ShapeType = any;

/** Type of a runtime null value */
export type NullType = null;

/** Type of a runtime error value */
export type ErrorType = string;

/** Generic runtime value */
export interface Value {
    /** Type of the value */
    type: ValueType;
    /** Value of the value */
    value:
        | NumberType
        | BooleanType
        | StringType
        | RangeType
        | PointType
        | CategoricalCoord
        | ScaleType
        | ShapeType
        | NullType
        | ErrorType;
}

/** Runtime number value */
export interface NumberValue extends Value {
    type: ValueType.Number;
    /** Value of the number value */
    value: NumberType;
}

/** Runtime boolean value */
export interface BooleanValue extends Value {
    type: ValueType.Boolean;
    /** Value of the boolean value */
    value: BooleanType;
}

/** Runtime string value */
export interface StringValue extends Value {
    type: ValueType.String;
    /** Value of the string value */
    value: StringType;
}

/** Runtime range value */
export interface RangeValue extends Value {
    type: ValueType.Range;
    /** Value of the range value */
    value: RangeType;
}

/** Runtime point value */
export interface PointValue extends Value {
    type: ValueType.Point;
    /** Value of the point value */
    value: PointType;
}

/** Runtime categorical coordinate value */
export interface CategoricalCoordValue extends Value {
    type: ValueType.CategoricalCoord;
    /** Value of the categorical coordinate value */
    value: CategoricalCoord;
}

/** Runtime scale value */
export interface ScaleValue extends Value {
    type: ValueType.Scale;
    /** Value of the scale value */
    value: ScaleType;
    /** Label of the scale value */
    label: string;
}

/** Runtime shape value */
export interface ShapeValue extends Value {
    type: ValueType.Shape;
    /** Value of the shape value */
    value: ShapeType;
    /** Label of the shape value */
    label: string;
    /** Whether the shape is a graph */
    isGraph?: boolean;
}

/** Runtime null value */
export interface NullValue extends Value {
    type: ValueType.Null;
    /** Value of the null value */
    value: NullType;
}

/** Runtime error value */
export interface ErrorValue extends Value {
    type: ValueType.Error;
    /** Value of the error value */
    value: ErrorType;
}

/** Properties of a function call */
export type FuncProps = {
    /** Arguments of the function call */
    args: Value[];
    /** Step of the function call */
    step: number;
    /** Key press event */
    keyPress?: string;
    /** Key hold event */
    keyHold?: string;
};

/** Function call in the runtime */
export type FuncCall = (props: FuncProps) => Value;
