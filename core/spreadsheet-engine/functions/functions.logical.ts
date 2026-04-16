import {
    BooleanValue,
    FuncProps,
    Value,
    ValueType,
} from "@/core/spreadsheet-engine/runtime";
import { createBoolean, expectArg, expectBoolean, parseArgs } from "./utils";

export namespace LogicalFunctions {
    // IF (BOOLEAN, ANY, ANY)
    export const conditional = ({ args }: FuncProps): Value => {
        const condition = expectBoolean(args, 0);
        const subsequent = expectArg(args, 1);
        const alternate = expectArg(args, 2);

        return condition.value ? subsequent : alternate;
    };

    // AND (...BOOLEAN)
    export const and = ({ args }: FuncProps): Value => {
        const values = parseArgs(args).filter(
            (value) => value.type === ValueType.Boolean,
        ) as BooleanValue[];

        const result = values.find((value) => !value.value) === undefined;
        return createBoolean(result);
    };

    // OR (...BOOLEAN)
    export const or = ({ args }: FuncProps): Value => {
        const values = parseArgs(args).filter(
            (value) => value.type === ValueType.Boolean,
        ) as BooleanValue[];

        const result = values.find((value) => value.value) !== undefined;
        return createBoolean(result);
    };
}
