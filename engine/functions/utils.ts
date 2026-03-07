import {
    BooleanType,
    BooleanValue,
    CategoricalCoord,
    CategoricalCoordValue,
    ErrorType,
    ErrorValue,
    NullValue,
    NumberType,
    NumberValue,
    PointType,
    PointValue,
    RangeValue,
    ScaleType,
    ScaleValue,
    ShapeType,
    ShapeValue,
    StringType,
    StringValue,
    Value,
    ValueType,
} from "../runtime";

/** Creates a runtime number value */
export const createNumber = (value: NumberType): NumberValue => ({
    type: ValueType.Number,
    value,
});

/** Creates a runtime boolean value */
export const createBoolean = (value: BooleanType): BooleanValue => ({
    type: ValueType.Boolean,
    value,
});

/** Creates a runtime string value */
export const createString = (value: StringType): StringValue => ({
    type: ValueType.String,
    value,
});

/** Creates a runtime point value */
export const createPoint = (value: PointType): PointValue => ({
    type: ValueType.Point,
    value,
});

/** Creates a runtime categorical coordinate value */
export const createCategoricalCoord = (
    value: CategoricalCoord,
): CategoricalCoordValue => ({
    type: ValueType.CategoricalCoord,
    value,
});

/** Creates a runtime scale value */
export const createScale = (value: ScaleType, label: string): ScaleValue => ({
    type: ValueType.Scale,
    value,
    label,
});

/** Creates a runtime shape value */
export const createShape = (
    value: ShapeType,
    label: string,
    isGraph?: boolean,
): ShapeValue => ({
    type: ValueType.Shape,
    value,
    label,
    isGraph,
});

/** Creates a runtime null value */
export const createNull = (): NullValue => ({
    type: ValueType.Null,
    value: null,
});

/** Creates a runtime error value */
export const createError = (value: ErrorType): ErrorValue => ({
    type: ValueType.Error,
    value,
});

/** Expects a number value from the given arguments at the given index */
export const expectNumber = (args: Value[], index: number): NumberValue => {
    return expectArg(args, index, ValueType.Number) as NumberValue;
};

/** Expects a boolean value from the given arguments at the given index */
export const expectBoolean = (args: Value[], index: number): BooleanValue => {
    return expectArg(args, index, ValueType.Boolean) as BooleanValue;
};

/** Expects a string value from the given arguments at the given index */
export const expectString = (args: Value[], index: number): StringValue => {
    return expectArg(args, index, ValueType.String) as StringValue;
};

/** Expects a range value from the given arguments at the given index */
export const expectRange = (args: Value[], index: number): RangeValue => {
    return expectArg(args, index, ValueType.Range) as RangeValue;
};

/** Expects a point value from the given arguments at the given index */
export const expectPoint = (args: Value[], index: number): PointValue => {
    return expectArg(args, index, ValueType.Point) as PointValue;
};

/** Expects a categorical coordinate value from the given arguments at the given index */
export const expectCategoricalCoord = (
    args: Value[],
    index: number,
): CategoricalCoordValue => {
    return expectArg(
        args,
        index,
        ValueType.CategoricalCoord,
    ) as CategoricalCoordValue;
};

/** Expects a shape value from the given arguments at the given index */
export const expectShape = (args: Value[], index: number): ShapeValue => {
    return expectArg(args, index, ValueType.Shape) as ShapeValue;
};

/** Expects a scale value from the given arguments at the given index */
export const expectScale = (args: Value[], index: number): ScaleValue => {
    return expectArg(args, index, ValueType.Scale) as ScaleValue;
};

/** Expects a value of the given type from the given arguments at the given index */
export const expectArg = (
    args: Value[],
    index: number,
    type?: ValueType,
): Value => {
    if (args.length - 1 < index) {
        throw new Error("Not enough function arguments");
    }

    if (type && args[index].type !== type) {
        throw new Error("Function argument type mismatch");
    }

    return args[index];
};

/**
 * Parses the given arguments into a flat array of values
 * @param args arguments to parse
 * @returns flat array of values
 */
export const parseArgs = (args: Value[]): Value[] => {
    const parsedArgs: Value[] = [];

    for (let i = 0; i < args.length; i++) {
        const arg = args[i];

        switch (arg.type) {
            case ValueType.Range: {
                const range = arg as RangeValue;

                for (const value of range.value) {
                    parsedArgs.push(value);
                }
                break;
            }
            default: {
                parsedArgs.push(arg);
                break;
            }
        }
    }

    return parsedArgs;
};
