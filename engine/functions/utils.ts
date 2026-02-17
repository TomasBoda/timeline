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

export const createNumber = (value: NumberType): NumberValue => ({
    type: ValueType.Number,
    value,
});

export const createBoolean = (value: BooleanType): BooleanValue => ({
    type: ValueType.Boolean,
    value,
});

export const createString = (value: StringType): StringValue => ({
    type: ValueType.String,
    value,
});

export const createPoint = (value: PointType): PointValue => ({
    type: ValueType.Point,
    value,
});

export const createCategoricalCoord = (
    value: CategoricalCoord,
): CategoricalCoordValue => ({
    type: ValueType.CategoricalCoord,
    value,
});

export const createScale = (value: ScaleType, label: string): ScaleValue => ({
    type: ValueType.Scale,
    value,
    label,
});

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

export const createNull = (): NullValue => ({
    type: ValueType.Null,
    value: null,
});

export const createError = (value: ErrorType): ErrorValue => ({
    type: ValueType.Error,
    value,
});

export const expectNumber = (args: Value[], index: number): NumberValue => {
    return expectArg(args, index, ValueType.Number) as NumberValue;
};

export const expectBoolean = (args: Value[], index: number): BooleanValue => {
    return expectArg(args, index, ValueType.Boolean) as BooleanValue;
};

export const expectString = (args: Value[], index: number): StringValue => {
    return expectArg(args, index, ValueType.String) as StringValue;
};

export const expectRange = (args: Value[], index: number): RangeValue => {
    return expectArg(args, index, ValueType.Range) as RangeValue;
};

export const expectPoint = (args: Value[], index: number): PointValue => {
    return expectArg(args, index, ValueType.Point) as PointValue;
};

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

export const expectShape = (args: Value[], index: number): ShapeValue => {
    return expectArg(args, index, ValueType.Shape) as ShapeValue;
};

export const expectScale = (args: Value[], index: number): ScaleValue => {
    return expectArg(args, index, ValueType.Scale) as ScaleValue;
};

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
