import {
    BooleanValue,
    NullValue,
    NumberValue,
    RangeValue,
    StringValue,
    Value,
    ValueType,
} from "./runtime.model";

export namespace RuntimeUtils {
    export const createNumber = (value: number): NumberValue => {
        return { type: ValueType.Number, value };
    };

    export const createBoolean = (value: boolean): BooleanValue => {
        return { type: ValueType.Boolean, value };
    };

    export const createString = (value: string): StringValue => {
        return { type: ValueType.String, value };
    };

    export const createNull = (): NullValue => {
        return { type: ValueType.Null, value: null };
    };

    export const createRange = (values: Value[]): RangeValue => {
        return { type: ValueType.Range, value: values };
    };
}
