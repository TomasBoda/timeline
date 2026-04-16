import { FuncProps, Value } from "@/core/spreadsheet-engine/runtime";
import { DATASETS } from "../datasets";
import {
    createBoolean,
    createError,
    createNull,
    createNumber,
    createString,
    expectString,
} from "./utils";

export namespace SpecialFunctions {
    // KEYPRESS (STRING)
    export const keypress = ({ args, keyPress }: FuncProps): Value => {
        const pressedKey = expectString(args, 0);

        return createBoolean(
            keyPress?.toUpperCase() === pressedKey.value.toUpperCase(),
        );
    };

    // KEYHOLD (STRING)
    export const keyhold = ({ args, keyHold }: FuncProps): Value => {
        const pressedKey = expectString(args, 0);

        return createBoolean(
            keyHold?.toUpperCase() === pressedKey.value.toUpperCase(),
        );
    };

    // DATASET (STRING, STRING)
    export const dataset = ({ args, step }: FuncProps): Value => {
        const key = expectString(args, 0);
        const column = expectString(args, 1);

        const dataset = DATASETS.get(key.value);

        if (!dataset) {
            return createError("Dataset not found");
        }

        const columnIndex = dataset.data[0].indexOf(column.value);

        if (columnIndex === -1) {
            return createError("Dataset column not found");
        }

        const datasetValue = dataset.data[step + 1]?.[columnIndex];

        if (datasetValue === undefined) {
            return createNull();
        }

        return createString(datasetValue);
    };

    // STEP ()
    export const step = ({ step }: FuncProps): Value => {
        return createNumber(step + 1);
    };
}
