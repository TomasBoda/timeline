import { BOOLEAN_FALSE, BOOLEAN_TRUE } from "../constants";
import { FuncProps, Value } from "../runtime";
import {
    createBoolean,
    createError,
    createNumber,
    expectString,
} from "./utils";

export namespace ConvertFunctions {
    // NUMBER (STRING)
    export const number = ({ args }: FuncProps): Value => {
        const value = expectString(args, 0);

        const isNumber = !Number.isNaN(Number(value.value));

        if (!isNumber) {
            return createError("Value is not a number");
        }

        return createNumber(Number(value.value));
    };

    // BOOLEAN (STRING)
    export const boolean = ({ args }: FuncProps): Value => {
        const value = expectString(args, 0);

        const normalized = value.value.toUpperCase().trim();

        if ([BOOLEAN_TRUE, BOOLEAN_FALSE].includes(normalized)) {
            return createBoolean(normalized === BOOLEAN_TRUE);
        }

        return createError("Value is not a boolean");
    };
}
