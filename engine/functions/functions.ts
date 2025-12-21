import {
    BooleanValue,
    CategoricalCoord,
    FuncProps,
    NumberValue,
    PointValue,
    ScaleType,
    ShapeType,
    StringValue,
    Value,
    ValueType,
} from "@/engine/runtime";
// @ts-ignore
import { compost as c, scale as s } from "compostjs";
import { BOOLEAN_FALSE, BOOLEAN_TRUE } from "../constants";
import { DATASETS } from "../datasets";
import {
    createBoolean,
    createCategoricalCoord,
    createError,
    createNull,
    createNumber,
    createPoint,
    createScale,
    createShape,
    createString,
    expectArg,
    expectBoolean,
    expectCategoricalCoord,
    expectNumber,
    expectPoint,
    expectRange,
    expectScale,
    expectShape,
    expectString,
    parseArgs,
} from "./utils";

// basic functions

export namespace Functions {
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

    // CHOICE (...ANY)
    export const choice = ({ args }: FuncProps): Value => {
        if (args.length === 0) return createNull();
        const index = Math.floor(Math.random() * args.length);
        return expectArg(args, index);
    };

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

    // LEN (NUMBER)
    export const len = ({ args }: FuncProps): Value => {
        const value = expectString(args, 0);
        const result = value.value.length;
        return createNumber(result);
    };

    // ROUND (NUMBER, NUMBER)
    export const round = ({ args }: FuncProps): Value => {
        const value = expectNumber(args, 0);
        const decimals = expectNumber(args, 1);
        const result = Number(value.value.toFixed(Math.max(decimals.value, 0)));
        return createNumber(result);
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

    // STEP ()
    export const step = ({ step }: FuncProps): Value => {
        return createNumber(step + 1);
    };
}

// graph functions

export namespace GraphFunctions {
    // SCALECONTINUOUS (NUMBER, NUMBER)
    export const scaleContinuous = ({ args }: FuncProps): Value => {
        const min = expectNumber(args, 0).value;
        const max = expectNumber(args, 1).value;

        const scale = s.continuous(min, max);
        return createScale(scale, "CONTINUOUS") as ScaleType;
    };

    // SCALECATEGORICAL (...STRING)
    export const scaleCategorical = ({ args }: FuncProps): Value => {
        const parsedNames = parseArgs(args);
        const names = parsedNames.map(
            (_, i) => expectString(parsedNames, i).value,
        );

        const scale = s.categorical(names);
        return createScale(scale, "CATEGORICAL") as ScaleType;
    };

    // TEXT (POINT, STRING)
    export const text = ({ args }: FuncProps): Value => {
        const point = expectPoint(args, 0).value;

        const content = expectString(args, 1).value;

        let graph;
        if (args[2]) {
            graph = c.text(
                point.x,
                point.y,
                content,
                expectString(args, 2).value,
            ) as ShapeType;
        } else if (args[2] && args[3]) {
            graph = c.text(
                point.x,
                point.y,
                content,
                expectString(args, 2).value,
                expectString(args, 3).value,
            ) as ShapeType;
        } else {
            graph = c.text(point.x, point.y, content) as ShapeType;
        }

        return createShape(graph, "TEXT");
    };

    // BUBBLE (POINT, NUMBER, NUMBER)
    export const bubble = ({ args }: FuncProps): Value => {
        const point = expectPoint(args, 0).value;
        const height = expectNumber(args, 1).value;
        const width = expectNumber(args, 2).value;
        const graph = c.bubble(point.x, point.y, height, width) as ShapeType;
        return createShape(graph, "BUBBLE");
    };

    // SHAPE (...POINT)
    export const shape = ({ args }: FuncProps): Value => {
        const parsedPoints = parseArgs(args);
        const points = parsedPoints.map((_, i) => expectPoint(parsedPoints, i));
        const compostPoints = points.map((point) => [
            point.value.x,
            point.value.y,
        ]);

        const graph = c.shape(compostPoints) as ShapeType;
        return createShape(graph, "SHAPE");
    };

    // LINE (...POINT)
    export const line = ({ args }: FuncProps): Value => {
        const parsedPoints = parseArgs(args);
        const points = parsedPoints
            .filter((value) => value.type === ValueType.Point)
            .map((value) => value as PointValue);

        const compostPoints = points.map((point) => [
            point.value.x,
            point.value.y,
        ]);

        const graph = c.line(compostPoints) as ShapeType;
        return createShape(graph, "LINE");
    };

    // COLUMN (STRING, NUMBER)
    export const column = ({ args }: FuncProps): Value => {
        const name = expectString(args, 0).value;
        const size = expectNumber(args, 1).value;

        const graph = c.column(name, size) as ShapeType;
        return createShape(graph, "COLUMN");
    };

    // BAR (NUMBER, STRING)
    export const bar = ({ args }: FuncProps): Value => {
        const size = expectNumber(args, 0).value;
        const name = expectString(args, 1).value;

        const graph = c.bar(size, name) as ShapeType;
        return createShape(graph, "BAR");
    };

    // FILLCOLOR (STRING, SHAPE)
    export const fillColor = ({ args }: FuncProps): Value => {
        const color = expectString(args, 0).value;
        const shape = expectShape(args, 1).value;

        const graph = c.fillColor(color, shape) as ShapeType;
        return createShape(graph, "FILLCOLOR");
    };

    // STROKECOLOR (STRING, SHAPE)
    export const strokeColor = ({ args }: FuncProps): Value => {
        const color = expectString(args, 0).value;
        const shape = expectShape(args, 1).value;

        const graph = c.strokeColor(color, shape) as ShapeType;
        return createShape(graph, "STROKECOLOR");
    };

    // FONT (STRING, STRING, SHAPE)
    export const font = ({ args }: FuncProps): Value => {
        const font = expectString(args, 0).value;
        const color = expectString(args, 1).value;
        const shape = expectShape(args, 2).value;

        const graph = c.font(font, color, shape) as ShapeType;
        return createShape(graph, "FONT");
    };

    // NEST (POINT, POINT, SHAPE)
    export const nest = ({ args }: FuncProps): Value => {
        const pointStart = expectPoint(args, 0).value;
        const pointEnd = expectPoint(args, 1).value;
        const shape = expectShape(args, 2).value;

        const graph = c.nest(
            pointStart.x,
            pointEnd.x,
            pointStart.y,
            pointEnd.y,
            shape,
        ) as ShapeType;

        return createShape(graph, "NEST");
    };

    // NESTX (NUMBER, NUMBER, SHAPE)
    export const nestX = ({ args }: FuncProps): Value => {
        let start: number | CategoricalCoord;
        let end: number | CategoricalCoord;
        const shape = expectShape(args, 2);

        if (args[0].type === ValueType.Number) {
            start = expectNumber(args, 0).value;
        } else {
            start = expectCategoricalCoord(args, 0).value;
        }

        if (args[1].type === ValueType.Number) {
            end = expectNumber(args, 1).value;
        } else {
            end = expectCategoricalCoord(args, 1).value;
        }

        const graph = c.nestX(start, end, shape) as ShapeType;
        return createShape(graph, "NESTX");
    };

    // NESTY (NUMBER, NUMBER, SHAPE)
    export const nestY = ({ args }: FuncProps): Value => {
        let start: number | CategoricalCoord;
        let end: number | CategoricalCoord;
        const shape = expectShape(args, 2);

        if (args[0].type === ValueType.Number) {
            start = expectNumber(args, 0).value;
        } else {
            start = expectCategoricalCoord(args, 0).value;
        }

        if (args[1].type === ValueType.Number) {
            end = expectNumber(args, 1).value;
        } else {
            end = expectCategoricalCoord(args, 1).value;
        }

        const graph = c.nestY(start, end, shape) as ShapeType;
        return createShape(graph, "NESTY");
    };

    // SCALE (SCALE, SCALE, SHAPE)
    export const scale = ({ args }: FuncProps): Value => {
        const scaleX = expectScale(args, 0).value;
        const scaleY = expectScale(args, 1).value;
        const shape = expectShape(args, 2).value;

        const graph = c.scale(scaleX, scaleY, shape) as ShapeType;
        return createShape(graph, "SCALE") as ScaleType;
    };

    // SCALEX (SCALE, SHAPE)
    export const scaleX = ({ args }: FuncProps): Value => {
        const scale = expectScale(args, 0).value;
        const shape = expectShape(args, 1).value;

        const graph = c.scaleX(scale, shape) as ShapeType;
        return createShape(graph, "SCALEX") as ScaleType;
    };

    // SCALEY (SCALE, SHAPE)
    export const scaleY = ({ args }: FuncProps): Value => {
        const scale = expectScale(args, 0).value;
        const shape = expectShape(args, 1).value;

        const graph = c.scaleY(scale, shape) as ShapeType;
        return createShape(graph, "SCALEY") as ScaleType;
    };

    // PADDING (NUMBER, NUMBER, NUMBER, NUMBER, SHAPE)
    export const padding = ({ args }: FuncProps): Value => {
        const top = expectNumber(args, 0).value;
        const right = expectNumber(args, 1).value;
        const bottom = expectNumber(args, 2).value;
        const left = expectNumber(args, 3).value;

        const shape = expectShape(args, 4).value;

        const graph = c.padding(top, right, bottom, left, shape) as ShapeType;
        return createShape(graph, "PADDING");
    };

    // OVERLAY (...SHAPE)
    export const overlay = ({ args }: FuncProps): Value => {
        const parsedShapes = parseArgs(args);
        const shapes = parsedShapes.map(
            (_, i) => expectShape(parsedShapes, i).value,
        );
        const graph = c.overlay(shapes) as ShapeType;

        return createShape(graph, "OVERLAY");
    };

    // AXES (STRING, SHAPE)
    export const axes = ({ args }: FuncProps): Value => {
        const config = expectString(args, 0);
        const shape = expectShape(args, 1);

        const graph = c.axes(config.value, shape.value) as ShapeType;
        return createShape(graph, "AXES");
    };

    // POINT (NUMBER, NUMBER)
    export const point = ({ args }: FuncProps): Value => {
        let x: number | CategoricalCoord;
        let y: number | CategoricalCoord;

        if (args[0].type === ValueType.Number) {
            x = expectNumber(args, 0).value;
        } else {
            x = expectCategoricalCoord(args, 0).value;
        }

        if (args[1].type === ValueType.Number) {
            y = expectNumber(args, 1).value;
        } else {
            y = expectCategoricalCoord(args, 1).value;
        }

        return createPoint({ x: x, y: y });
    };

    // COORD (STRING | NUMBER, NUMBER | STRING)
    export const coord = ({ args }: FuncProps): Value => {
        if (args[0].type === ValueType.String) {
            return createCategoricalCoord([
                expectString(args, 0).value,
                expectNumber(args, 1).value,
            ]);
        } else {
            return createCategoricalCoord([
                expectNumber(args, 0).value,
                expectString(args, 1).value,
            ]);
        }
    };

    // GRAPH (SHAPE)
    export const graph = ({ args }: FuncProps): Value => {
        const shape = expectShape(args, 0);
        return createShape(shape.value, shape.label, true);
    };
}
