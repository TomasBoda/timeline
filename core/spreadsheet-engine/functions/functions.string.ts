import {
    BooleanValue,
    FuncProps,
    NumberValue,
    StringValue,
    Value,
    ValueType,
} from "@/core/spreadsheet-engine/runtime";
import { BOOLEAN_FALSE, BOOLEAN_TRUE } from "../constants";
import {
    createNumber,
    createString,
    expectNumber,
    expectString,
} from "./utils";

export namespace StringFunctions {
    // CONCAT (...ANY)
    export const concat = ({ args }: FuncProps): Value => {
        let result = "";

        for (const arg of args) {
            switch (arg.type) {
                case ValueType.Number:
                    result += (arg as NumberValue).value;
                    break;
                case ValueType.Boolean:
                    result += (arg as BooleanValue).value
                        ? BOOLEAN_TRUE
                        : BOOLEAN_FALSE;
                    break;
                case ValueType.String:
                    result += (arg as StringValue).value;
                    break;
            }
        }

        return createString(result);
    };

    // LEFT (STRING, NUMBER)
    export const left = ({ args }: FuncProps): Value => {
        const value = expectString(args, 0);
        const offset = expectNumber(args, 1);
        const result = value.value.substring(0, offset.value);
        return createString(result);
    };

    // RIGHT (STRING, NUMBER)
    export const right = ({ args }: FuncProps): Value => {
        const value = expectString(args, 0);
        const offset = expectNumber(args, 1);
        const result = value.value.substring(value.value.length - offset.value);
        return createString(result);
    };

    // MID (STRING, NUMBER, NUMBER)
    export const mid = ({ args }: FuncProps): Value => {
        const value = expectString(args, 0);
        const offsetLeft = expectNumber(args, 1);
        const offsetRight = expectNumber(args, 2);

        if (offsetLeft.value + offsetRight.value >= value.value.length) {
            return createString("");
        }

        const result = value.value.substring(
            offsetLeft.value,
            value.value.length - offsetRight.value,
        );
        return createString(result);
    };

    // LEN (STRING)
    export const len = ({ args }: FuncProps): Value => {
        const value = expectString(args, 0);
        const result = value.value.length;
        return createNumber(result);
    };
}
