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
    /** Creates a runtime number value */
    export const createNumber = (value: number): NumberValue => {
        return { type: ValueType.Number, value };
    };

    /** Creates a runtime boolean value */
    export const createBoolean = (value: boolean): BooleanValue => {
        return { type: ValueType.Boolean, value };
    };

    /** Creates a runtime string value */
    export const createString = (value: string): StringValue => {
        return { type: ValueType.String, value };
    };

    /** Creates a runtime null value */
    export const createNull = (): NullValue => {
        return { type: ValueType.Null, value: null };
    };

    /** Creates a runtime range value */
    export const createRange = (values: Value[]): RangeValue => {
        return { type: ValueType.Range, value: values };
    };
}
