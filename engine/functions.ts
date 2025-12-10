import {
    BooleanType,
    BooleanValue,
    CategoricalCoord,
    CategoricalCoordValue,
    ErrorType,
    ErrorValue,
    FuncCall,
    FuncProps,
    NullValue,
    NumberType,
    NumberValue,
    PointType,
    PointValue,
    RangeValue,
    ScaleType,
    ScaleValue,
    ShapeType,
    ShapeValue,
    StringType,
    StringValue,
    Value,
    ValueType,
} from "@/engine/runtime";
// @ts-ignore
import { compost as c, scale as s } from "compostjs";
import { BOOLEAN_FALSE, BOOLEAN_TRUE } from "./constants";
import { DATASETS } from "./datasets";

// utils

const createNumber = (value: NumberType): NumberValue => ({
    type: ValueType.Number,
    value,
});

const createBoolean = (value: BooleanType): BooleanValue => ({
    type: ValueType.Boolean,
    value,
});

const createString = (value: StringType): StringValue => ({
    type: ValueType.String,
    value,
});

const createNull = (): NullValue => ({
    type: ValueType.Null,
    value: null,
});

const createError = (value: ErrorType): ErrorValue => ({
    type: ValueType.Error,
    value,
});

const createPoint = (value: PointType): PointValue => ({
    type: ValueType.Point,
    value,
});

const createCategoricalCoord = (
    value: CategoricalCoord,
): CategoricalCoordValue => ({
    type: ValueType.CategoricalCoord,
    value,
});

const createScale = (value: ScaleType, label: string): ScaleValue => ({
    type: ValueType.Scale,
    value,
    label,
});

const createShape = (
    value: ShapeType,
    label: string,
    isGraph?: boolean,
): ShapeValue => ({
    type: ValueType.Shape,
    value,
    label,
    isGraph,
});

// expect

const expectNumber = (args: Value[], index: number): NumberValue => {
    return expectArg(args, index, ValueType.Number) as NumberValue;
};

const expectBoolean = (args: Value[], index: number): BooleanValue => {
    return expectArg(args, index, ValueType.Boolean) as BooleanValue;
};

const expectString = (args: Value[], index: number): StringValue => {
    return expectArg(args, index, ValueType.String) as StringValue;
};

const expectRange = (args: Value[], index: number): RangeValue => {
    return expectArg(args, index, ValueType.Range) as RangeValue;
};

const expectPoint = (args: Value[], index: number): PointValue => {
    return expectArg(args, index, ValueType.Point) as PointValue;
};

const expectCategoricalCoord = (
    args: Value[],
    index: number,
): CategoricalCoordValue => {
    return expectArg(
        args,
        index,
        ValueType.CategoricalCoord,
    ) as CategoricalCoordValue;
};

const expectShape = (args: Value[], index: number): ShapeValue => {
    return expectArg(args, index, ValueType.Shape) as ShapeValue;
};

const expectScale = (args: Value[], index: number): ScaleValue => {
    return expectArg(args, index, ValueType.Scale) as ScaleValue;
};

const expectArg = (args: Value[], index: number, type?: ValueType): Value => {
    if (args.length - 1 < index) {
        throw new Error("Not enough function arguments");
    }

    if (type && args[index].type !== type) {
        throw new Error("Function argument type mismatch");
    }

    return args[index];
};

const parseArgs = (args: Value[]): Value[] => {
    const parsedArgs: Value[] = [];

    for (let i = 0; i < args.length; i++) {
        if (args[i].type === ValueType.Range) {
            const range = args[i] as RangeValue;

            for (const value of range.value) {
                parsedArgs.push(value);
            }
        } else {
            parsedArgs.push(args[i]);
        }
    }

    return parsedArgs;
};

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

export const SUPPORTED_FUNCTIONS = [
    "KEYPRESS",
    "KEYHOLD",

    "DATASET",

    "ABS",
    "FLOOR",
    "CEILING",
    "POWER",
    "PI",
    "SIN",
    "COS",
    "TAN",
    "RADIANS",
    "LOG",
    "EXP",
    "SQRT",
    "ROUND",
    "NORM",
    "STDDEV",
    "SIGN",

    "RAND",
    "RANDBETWEEN",
    "CHOICE",

    "MIN",
    "MAX",
    "SUM",
    "PRODUCT",
    "AVERAGE",
    "COUNT",
    "COUNTIF",

    "IF",
    "AND",
    "OR",

    "INDEX",
    "MATCH",

    "CONCAT",
    "LEFT",
    "RIGHT",
    "MID",
    "LEN",

    "STEP",

    "CONTINUOUS",
    "CATEGORICAL",
    "TEXT",
    "BUBBLE",
    "SHAPE",
    "LINE",
    "COLUMN",
    "BAR",
    "FILLCOLOR",
    "STROKECOLOR",
    "FONT",
    "NEST",
    "NESTX",
    "NESTY",
    "SCALE",
    "SCALEX",
    "SCALEY",
    "PADDING",

    "OVERLAY",
    "AXES",

    "POINT",
    "COORD",

    "GRAPH",
] as const;

export type FunctionName = (typeof SUPPORTED_FUNCTIONS)[number];

type FunctionCategory =
    | "Math"
    | "Special"
    | "Range"
    | "Graph"
    | "Text"
    | "Logical"
    | "Simulation";
export interface FunctionInfo {
    name: string;
    description: string;
    example: string;
    category: FunctionCategory;
}

export const FUNCTIONS_INFO: {
    [key in FunctionName]: FunctionInfo;
} = {
    KEYPRESS: {
        name: "KEYPRESS",
        description:
            "This function is used for user interaction using the keyboard while the simulation is running. Returns true if the provided key is pressed. This function returns true only in the step it was pressed in and its subsequent press required to release it first.",
        example: '= KEYPRESS("A")',
        category: "Special",
    },
    KEYHOLD: {
        name: "KEYHOLD",
        description:
            "This function is used for user interaction using the keyboard while the simulation is running. Returns true if the provided key is pressed. This function returns true until the key is released.",
        example: '= KEYHOLD("A")',
        category: "Special",
    },
    DATASET: {
        name: "DATASET",
        description: "This function retrieves a dataset by key.",
        example: '= DATASET("bitcoin")',
        category: "Special",
    },
    ABS: {
        name: "ABS",
        description:
            "This function returns the absolute value of the provided numeric value.",
        example: "= ABS(-12.5)",
        category: "Math",
    },
    FLOOR: {
        name: "FLOOR",
        description:
            "This function returns the largest integer less than or equal to the provided numeric value.",
        example: "= FLOOR(10.8)",
        category: "Math",
    },
    CEILING: {
        name: "CEILING",
        description:
            "This function returns the smallest integer greater than or equal to the provided numeric value.",
        example: "= CEILING(6.2)",
        category: "Math",
    },
    POWER: {
        name: "POWER",
        description:
            "This function returns the result of raising the first argument to the power of the second argument.",
        example: "= POWER(2, 3)",
        category: "Math",
    },
    PI: {
        name: "PI",
        description: "This function returns the value of pi.",
        example: "= PI()",
        category: "Math",
    },
    SIN: {
        name: "SIN",
        description:
            "This function returns the sine of the provided numeric value.",
        example: "= SIN(45)",
        category: "Math",
    },
    COS: {
        name: "COS",
        description:
            "This function returns the cosine of the provided numeric value.",
        example: "= COS(45)",
        category: "Math",
    },
    TAN: {
        name: "TAN",
        description:
            "This function returns the tangent of the provided numeric value.",
        example: "= TAN(45)",
        category: "Math",
    },
    RADIANS: {
        name: "RADIANS",
        description:
            "This function converts the provided angle in degrees to radians.",
        example: "= RADIANS(180)",
        category: "Math",
    },
    LOG: {
        name: "LOG",
        description:
            "This function returns the natural logarithm of the provided numeric value.",
        example: "= LOG(15)",
        category: "Math",
    },
    EXP: {
        name: "EXP",
        description:
            "This function returns the result of raising e to the power of the provided numeric value.",
        example: "= EXP(12)",
        category: "Math",
    },
    SQRT: {
        name: "SQRT",
        description:
            "This function returns the square root of the provided numeric value.",
        example: "= SQRT(9)",
        category: "Math",
    },
    ROUND: {
        name: "ROUND",
        description:
            "This function returns the provided numeric value rounded to the specified number of decimal places.",
        example: "= ROUND(10.583, 2)",
        category: "Math",
    },
    NORM: {
        name: "NORM",
        description:
            "This function returns a random number from a normal distribution with a mean of 0 and a standard deviation of 1.",
        example: "= NORM()",
        category: "Math",
    },
    STDDEV: {
        name: "STDDEV",
        description:
            "This function returns the standard deviation of the provided list of numeric values.",
        example: "= STDDEV(A2:A5)",
        category: "Math",
    },
    SIGN: {
        name: "SIGN",
        description:
            "This function returns the sign of the provided numeric value. Returns 1 if the value is positive, -1 if the value is negative, and 0 if the value is zero.",
        example: "= SIGN(10)",
        category: "Math",
    },
    RAND: {
        name: "RAND",
        description:
            "This function returns a random floating point number between 0 and 1.",
        example: "= RAND()",
        category: "Math",
    },
    RANDBETWEEN: {
        name: "RANDBETWEEN",
        description:
            "This function returns a random integer between the two provided values. The first argument is the minimum value and the second argument is the maximum value.",
        example: "= RANDBETWEEN(5, 12)",
        category: "Math",
    },
    CHOICE: {
        name: "CHOICE",
        description:
            "This function returns a random value from the provided list of values.",
        example: "= CHOICE(10, 20, 30)",
        category: "Math",
    },
    MIN: {
        name: "MIN",
        description:
            "This function returns the minimum value from the provided list of numeric values.",
        example: "= MIN(A2:A5)",
        category: "Math",
    },
    MAX: {
        name: "MAX",
        description:
            "This function returns the maximum value from the provided list of numeric values.",
        example: "= MAX(A2:A5)",
        category: "Math",
    },
    SUM: {
        name: "SUM",
        description:
            "This function returns the sum of the provided list of numeric values.",
        example: "= SUM(A2:A5)",
        category: "Math",
    },
    PRODUCT: {
        name: "PRODUCT",
        description:
            "This function returns the product of the provided list of numeric values.",
        example: "= PRODUCT(A2:A5)",
        category: "Math",
    },
    AVERAGE: {
        name: "AVERAGE",
        description:
            "This function returns the average of the provided list of numeric values.",
        example: "= AVERAGE(A2:A5)",
        category: "Math",
    },
    COUNT: {
        name: "COUNT",
        description:
            "This function returns the number of numeric values in the provided list.",
        example: "= COUNT(A2:A5)",
        category: "Range",
    },
    COUNTIF: {
        name: "COUNTIF",
        description:
            "This function returns the number of values in the provided list that meet the provided condition.",
        example: "= COUNTIF(A2:A5, TRUE)",
        category: "Range",
    },
    IF: {
        name: "IF",
        description:
            "This function returns one of two values based on the provided condition. If the condition is true, the first argument is returned. Otherwise, the second argument is returned.",
        example: '= IF(10 > 20, "Yes", "No")',
        category: "Logical",
    },
    AND: {
        name: "AND",
        description:
            "This function returns true if all of the provided arguments are true. Otherwise, it returns false.",
        example: "= AND(10 > 20, TRUE)",
        category: "Logical",
    },
    OR: {
        name: "OR",
        description:
            "This function returns true if at least one of the provided arguments is true. Otherwise, it returns false.",
        example: "= OR(10 > 20, FALSE)",
        category: "Logical",
    },
    INDEX: {
        name: "INDEX",
        description:
            "This function returns the value at the provided index in the provided list.",
        example: "= INDEX(A2:A5, 2)",
        category: "Range",
    },
    MATCH: {
        name: "MATCH",
        description:
            "This function returns the index of the provided value in the provided list. If the value is not found, it returns -1.",
        example: '= MATCH("ID", A2:A5)',
        category: "Range",
    },
    CONCAT: {
        name: "CONCAT",
        description:
            "This function returns a concatenated string of the provided list of values.",
        example: '= CONCAT("Hello", "World", "!")',
        category: "Text",
    },
    LEFT: {
        name: "LEFT",
        description:
            "This function returns the left part of the provided string. The first argument is the string and the second argument is the number of characters to return.",
        example: '= LEFT("Hello", 5)',
        category: "Text",
    },
    RIGHT: {
        name: "RIGHT",
        description:
            "This function returns the right part of the provided string. The first argument is the string and the second argument is the number of characters to return.",
        example: '= RIGHT("Hello", 5)',
        category: "Text",
    },
    MID: {
        name: "MID",
        description:
            "This function returns the middle part of the provided string. The first argument is the string, the second argument is the starting index, and the third argument is the number of characters to return.",
        example: '= MID("Hello", 1, 5)',
        category: "Text",
    },
    LEN: {
        name: "LEN",
        description: "This function returns the length of the provided string.",
        example: '= LEN("Hello")',
        category: "Text",
    },
    STEP: {
        name: "STEP",
        description:
            "This function returns the current step of the simulation.",
        example: "= STEP()",
        category: "Simulation",
    },
    CONTINUOUS: {
        name: "CONTINUOUS",
        description:
            "This function returns a continuous scale. The first argument is the minimum value and the second argument is the maximum value.",
        example: "= CONTINUOUS(10, 20)",
        category: "Graph",
    },
    CATEGORICAL: {
        name: "CATEGORICAL",
        description:
            "This function returns a categorical scale. The first argument is the minimum value and the second argument is the maximum value.",
        example: "= CATEGORICAL(10, 20)",
        category: "Graph",
    },
    TEXT: {
        name: "TEXT",
        description:
            "This function returns the provided value as a text string.",
        example: '= TEXT("Hello")',
        category: "Graph",
    },
    BUBBLE: {
        name: "BUBBLE",
        description:
            "This function returns a bubble chart. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= BUBBLE(10, 20, 30)",
        category: "Graph",
    },
    SHAPE: {
        name: "SHAPE",
        description:
            "This function returns a shape. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= SHAPE(10, 20, 30)",
        category: "Graph",
    },
    LINE: {
        name: "LINE",
        description:
            "This function returns a line. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= LINE(10, 20, 30)",
        category: "Graph",
    },
    COLUMN: {
        name: "COLUMN",
        description:
            "This function returns a column. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= COLUMN(10, 20, 30)",
        category: "Graph",
    },
    BAR: {
        name: "BAR",
        description:
            "This function returns a bar. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= BAR(10, 20, 30)",
        category: "Graph",
    },
    FILLCOLOR: {
        name: "FILLCOLOR",
        description:
            "This function returns a fill color. The first argument is the color name.",
        example: '= FILLCOLOR("red")',
        category: "Graph",
    },
    STROKECOLOR: {
        name: "STROKECOLOR",
        description:
            "This function returns a stroke color. The first argument is the color name.",
        example: '= STROKECOLOR("red")',
        category: "Graph",
    },
    FONT: {
        name: "FONT",
        description:
            "This function returns a font. The first argument is the font name.",
        example: '= FONT("Arial")',
        category: "Graph",
    },
    NEST: {
        name: "NEST",
        description:
            "This function returns a nest. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= NEST(10, 20, 30)",
        category: "Graph",
    },
    NESTX: {
        name: "NESTX",
        description:
            "This function returns a nest x. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= NESTX(10, 20, 30)",
        category: "Graph",
    },
    NESTY: {
        name: "NESTY",
        description:
            "This function returns a nest y. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= NESTY(10, 20, 30)",
        category: "Graph",
    },
    SCALE: {
        name: "SCALE",
        description:
            "This function returns a scale. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= SCALE(10, 20, 30)",
        category: "Graph",
    },
    SCALEX: {
        name: "SCALEX",
        description:
            "This function returns a scale x. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= SCALEX(10, 20, 30)",
        category: "Graph",
    },
    SCALEY: {
        name: "SCALEY",
        description:
            "This function returns a scale y. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= SCALEY(10, 20, 30)",
        category: "Graph",
    },
    PADDING: {
        name: "PADDING",
        description:
            "This function returns a padding. The first argument is the top padding, the second argument is the right padding, the third argument is the bottom padding, and the fourth argument is the left padding.",
        example: "= PADDING(10, 20, 30, 40)",
        category: "Graph",
    },
    OVERLAY: {
        name: "OVERLAY",
        description:
            "This function returns an overlay. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= OVERLAY(10, 20, 30)",
        category: "Graph",
    },
    AXES: {
        name: "AXES",
        description:
            "This function returns an axes. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: '= AXES("x", "y")',
        category: "Graph",
    },
    POINT: {
        name: "POINT",
        description:
            "This function returns a point. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= POINT(10, 20)",
        category: "Graph",
    },
    COORD: {
        name: "COORD",
        description:
            "This function returns a categorical coord. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: '= COORD("x", 10)',
        category: "Graph",
    },
    GRAPH: {
        name: "GRAPH",
        description:
            "This function returns a graph. The first argument is the value to render.",
        example: "= GRAPH(A2)",
        category: "Graph",
    },
};

const CATEGORY_ORDER: FunctionCategory[] = [
    "Math",
    "Logical",
    "Range",
    "Text",
    "Special",
    "Simulation",
    "Graph",
];

export const FUNCTIONS_INFO_LIST = (
    Object.values(FUNCTIONS_INFO) as FunctionInfo[]
).sort((a, b) => {
    const categoryOrderA = CATEGORY_ORDER.indexOf(
        a.category as (typeof CATEGORY_ORDER)[number],
    );
    const categoryOrderB = CATEGORY_ORDER.indexOf(
        b.category as (typeof CATEGORY_ORDER)[number],
    );

    if (categoryOrderA !== categoryOrderB) {
        if (categoryOrderA === -1) return 1;
        if (categoryOrderB === -1) return -1;
        return categoryOrderA - categoryOrderB;
    }

    return a.name.localeCompare(b.name);
});

export const FUNCTIONS: { [key in FunctionName]: FuncCall } = {
    KEYPRESS: Functions.keypress,
    KEYHOLD: Functions.keyhold,
    DATASET: Functions.dataset,

    ABS: Functions.abs,
    FLOOR: Functions.floor,
    CEILING: Functions.ceiling,
    POWER: Functions.power,
    PI: Functions.pi,
    SIN: Functions.sin,
    COS: Functions.cos,
    TAN: Functions.tan,
    RADIANS: Functions.radians,
    LOG: Functions.log,
    EXP: Functions.exp,
    SQRT: Functions.sqrt,
    ROUND: Functions.round,
    NORM: Functions.norm,
    STDDEV: Functions.stddev,
    SIGN: Functions.sign,

    RAND: Functions.rand,
    RANDBETWEEN: Functions.randbetween,
    CHOICE: Functions.choice,

    MIN: Functions.min,
    MAX: Functions.max,
    SUM: Functions.sum,
    PRODUCT: Functions.product,
    AVERAGE: Functions.average,
    COUNT: Functions.count,
    COUNTIF: Functions.countif,

    IF: Functions.conditional,
    AND: Functions.and,
    OR: Functions.or,

    INDEX: Functions.index,
    MATCH: Functions.match,

    CONCAT: Functions.concat,
    LEFT: Functions.left,
    RIGHT: Functions.right,
    MID: Functions.mid,
    LEN: Functions.len,

    STEP: Functions.step,

    CONTINUOUS: GraphFunctions.scaleContinuous,
    CATEGORICAL: GraphFunctions.scaleCategorical,

    TEXT: GraphFunctions.text,
    BUBBLE: GraphFunctions.bubble,
    SHAPE: GraphFunctions.shape,
    LINE: GraphFunctions.line,
    COLUMN: GraphFunctions.column,
    BAR: GraphFunctions.bar,

    FILLCOLOR: GraphFunctions.fillColor,
    STROKECOLOR: GraphFunctions.strokeColor,
    FONT: GraphFunctions.font,

    NEST: GraphFunctions.nest,
    NESTX: GraphFunctions.nestX,
    NESTY: GraphFunctions.nestY,
    SCALE: GraphFunctions.scale,
    SCALEX: GraphFunctions.scaleX,
    SCALEY: GraphFunctions.scaleY,
    PADDING: GraphFunctions.padding,

    OVERLAY: GraphFunctions.overlay,
    AXES: GraphFunctions.axes,

    POINT: GraphFunctions.point,
    COORD: GraphFunctions.coord,

    GRAPH: GraphFunctions.graph,
};
