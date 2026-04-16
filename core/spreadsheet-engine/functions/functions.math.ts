import {
    FuncProps,
    NumberValue,
    Value,
    ValueType,
} from "@/core/spreadsheet-engine/runtime";
import {
    createError,
    createNumber,
    expectArg,
    expectNumber,
    expectRange,
    parseArgs,
} from "./utils";

export namespace MathFunctions {
    // ABS (NUMBER)
    export const abs = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const result = Math.abs(value.value);
        return createNumber(result);
    };

    // FLOOR (NUMBER)
    export const floor = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const result = Math.floor(value.value);
        return createNumber(result);
    };

    // CEILING (NUMBER)
    export const ceiling = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const result = Math.ceil(value.value);
        return createNumber(result);
    };

    // POWER (NUMBER, NUMBER)
    export const power = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const power = expectNumber(args, 1);
        const result = Math.pow(value.value, power.value);
        return createNumber(result);
    };

    // RADIANS (NUMBER)
    export const radians = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const result = (value.value / 180) * Math.PI;
        return createNumber(result);
    };

    // SIN (NUMBER)
    export const sin = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const result = Math.sin(value.value);
        return createNumber(result);
    };

    // COS (NUMBER)
    export const cos = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const result = Math.cos(value.value);
        return createNumber(result);
    };

    // TAN (NUMBER)
    export const tan = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const result = Math.tan(value.value);
        return createNumber(result);
    };

    // ATAN (NUMBER, NUMBER)
    export const atan = ({ args }: FuncProps): Value => {
        const value1 = expectNumber(args, 0);
        const value2 = expectNumber(args, 1);
        const result = Math.atan2(value1.value, value2.value);
        return createNumber(result);
    };

    // HYPOT (NUMBER, NUMBER)
    export const hypot = ({ args }: FuncProps): Value => {
        const value1 = expectNumber(args, 0);
        const value2 = expectNumber(args, 1);
        const result = Math.hypot(value1.value, value2.value);
        return createNumber(result);
    };

    // NORM ()
    export const norm = (): Value => {
        const randNorm = () => {
            let u = 0;
            let v = 0;

            while (u === 0) u = Math.random();
            while (v === 0) v = Math.random();

            return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
        };

        const result = randNorm();
        return createNumber(result);
    };

    // STDDEV (RANGE)
    export const stddev = ({ args }: FuncProps): Value => {
        const values = parseArgs(args).filter(
            (value) => value.type === ValueType.Number,
        ) as NumberValue[];

        const n = values.length;
        const mean = values.reduce((a, b) => a + b.value, 0) / n;
        const result = Math.sqrt(
            values
                .map((value) => Math.pow(value.value - mean, 2))
                .reduce((a, b) => a + b) / n,
        );

        return createNumber(result);
    };

    // SIGN (NUMBER)
    export const sign = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const result = value.value > 0 ? 1 : value.value < 0 ? -1 : 0;
        return createNumber(result);
    };

    // PI ()
    export const pi = (): Value => {
        return createNumber(Math.PI);
    };

    // LOG (NUMBER)
    export const log = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const result = Math.log(value.value);
        return createNumber(result);
    };

    // EXP (NUMBER)
    export const exp = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const result = Math.exp(value.value);
        return createNumber(result);
    };

    // SQRT (NUMBER)
    export const sqrt = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const result = Math.sqrt(value.value);

        if (isNaN(result)) {
            return createError("Invalid SQRT input");
        }

        return createNumber(result);
    };

    // RAND ()
    export const rand = ({}: FuncProps): Value => {
        const result = Math.random();
        return createNumber(result);
    };

    // RANDBETWEEN (NUMBER, NUMBER)
    export const randbetween = ({ args }: FuncProps): Value => {
        const min = expectNumber(args, 0);
        const max = expectNumber(args, 1);
        const result =
            Math.floor(Math.random() * (max.value - min.value + 1)) + min.value;
        return createNumber(result);
    };

    // ROUND (NUMBER, NUMBER)
    export const round = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const decimals = expectNumber(args, 1);
        const result = Number(value.value.toFixed(Math.max(decimals.value, 0)));
        return createNumber(result);
    };

    // MIN (RANGE)
    export const min = ({ args }: FuncProps): Value => {
        const values = parseArgs(args).filter(
            (value) => value.type === ValueType.Number,
        ) as NumberValue[];

        const min = values.reduce<number | undefined>((acc, value) => {
            if (value.type !== ValueType.Number) {
                return acc;
            }

            const numberValue = value as NumberValue;

            return acc === undefined
                ? numberValue.value
                : Math.min(acc, numberValue.value);
        }, undefined);

        return createNumber(min ?? 0);
    };

    // MAX (RANGE)
    export const max = ({ args }: FuncProps): Value => {
        const values = parseArgs(args).filter(
            (value) => value.type === ValueType.Number,
        ) as NumberValue[];

        const max = values.reduce<number | undefined>((acc, value) => {
            return acc === undefined ? value.value : Math.max(acc, value.value);
        }, undefined);

        return createNumber(max ?? 0);
    };

    // SUM (RANGE)
    export const sum = ({ args }: FuncProps): Value => {
        const values = parseArgs(args).filter(
            (value) => value.type === ValueType.Number,
        ) as NumberValue[];

        const sum = values.reduce<number>((acc, value) => {
            if (value.type !== ValueType.Number) {
                return acc;
            }

            const numberValue = value as NumberValue;
            return acc + numberValue.value;
        }, 0);

        return createNumber(sum);
    };

    // PRODUCT (RANGE)
    export const product = ({ args }: FuncProps): Value => {
        const values = parseArgs(args).filter(
            (value) => value.type === ValueType.Number,
        ) as NumberValue[];

        const sum = values.reduce<number>((acc, value) => {
            if (value.type !== ValueType.Number) {
                return acc;
            }

            const numberValue = value as NumberValue;
            return acc * numberValue.value;
        }, 1);

        return createNumber(sum);
    };

    // AVERAGE (RANGE)
    export const average = ({ args }: FuncProps): Value => {
        const values = parseArgs(args).filter(
            (value) => value.type === ValueType.Number,
        ) as NumberValue[];

        const sum = values.reduce<[number, number]>(
            (acc, value) => {
                if (value.type !== ValueType.Number) {
                    return acc;
                }

                const numberValue = value as NumberValue;
                return [acc[0] + numberValue.value, acc[1] + 1];
            },
            [0, 0],
        );

        if (sum[1] === 0) {
            return createNumber(0);
        }

        const average = sum[0] / sum[1];

        return createNumber(average);
    };

    // COUNT (RANGE)
    export const count = ({ args }: FuncProps): Value => {
        const values = parseArgs(args).filter(
            (value) => value.type === ValueType.Number,
        ) as NumberValue[];

        const count = values.reduce<number>((acc, value) => {
            if (value.type !== ValueType.Number) {
                return acc;
            }

            return acc + 1;
        }, 0);

        return createNumber(count);
    };

    // COUNTIF (RANGE, ANY)
    export const countif = ({ args }: FuncProps): Value => {
        const range = expectRange(args, 0);
        const matcher = expectArg(args, 1);

        const count = range.value.reduce<number>((acc, value) => {
            if (value.type !== matcher.type) {
                return acc;
            }

            if (value.value === matcher.value) {
                return acc + 1;
            }

            return acc;
        }, 0);

        return createNumber(count);
    };
}
