import { FuncProps, Value } from "@/core/spreadsheet-engine/runtime";
import {
    createNull,
    createNumber,
    expectArg,
    expectNumber,
    expectRange,
} from "./utils";

export namespace RangeFunctions {
    // CHOICE (...ANY)
    export const choice = ({ args }: FuncProps): Value => {
        if (args.length === 0) return createNull();
        const index = Math.floor(Math.random() * args.length);
        return expectArg(args, index);
    };

    // INDEX (RANGE, NUMBER)
    export const index = ({ args }: FuncProps): Value => {
        const lookupRange = expectRange(args, 0);
        const index = expectNumber(args, 1);

        if (index.value < 0 || index.value > lookupRange.value.length - 1) {
            return createNull();
        }

        return lookupRange.value[index.value];
    };

    // MATCH (ANY, RANGE)
    export const match = ({ args }: FuncProps): Value => {
        const lookupValue = args[0];
        const lookupRange = expectRange(args, 1);

        const index = lookupRange.value.findIndex(
            (value) =>
                value.type === lookupValue.type &&
                value.value === lookupValue.value,
        );

        if (index === -1) {
            return createNull();
        }

        return createNumber(index);
    };
}
