import { FuncProps, Value } from "@/engine/runtime";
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

    // DATASET (STRING)
    export const dataset = ({ args, step }: FuncProps): Value => {
        const key = expectString(args, 0);
        const dataset = DATASETS.get(key.value);

        if (!dataset) {
            return createError("Dataset not found");
        }

        const datasetValue = dataset.data[step];

        if (datasetValue === undefined) {
            return createNull();
        }

        if (typeof datasetValue === "number") {
            return createNumber(datasetValue);
        }
        if (typeof datasetValue === "string") {
            return createString(datasetValue);
        }
        if (typeof datasetValue === "boolean") {
            return createBoolean(datasetValue);
        }

        return createNull();
    };

    // STEP ()
    export const step = ({ step }: FuncProps): Value => {
        return createNumber(step + 1);
    };
}
