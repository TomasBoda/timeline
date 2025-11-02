import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { compost as c, scale as s } from "compostjs";
import {
    BooleanType,
    BooleanValue,
    CategoricalCoord,
    CategoricalCoordValue,
    CellLiteralValue,
    ErrorValue,
    FuncProps,
    GraphType,
    GraphValue,
    NumberType,
    NumberValue,
    PointType,
    PointValue,
    RangeType,
    RangeValue,
    ScaleType,
    ScaleValue,
    ShapeType,
    ShapeValue,
    StringType,
    StringValue,
    Value,
    ValueType,
    Timelapse,
    FuncCall,
} from "@/engine/runtime";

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

const createRange = (value: RangeType): RangeValue => ({
    type: ValueType.Range,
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

const createShape = (value: ShapeType, label: string): ShapeValue => ({
    type: ValueType.Shape,
    value,
    label,
});

const createScale = (value: ScaleType, label: string): ScaleValue => ({
    type: ValueType.Scale,
    value,
    label,
});

const createGraph = (value: GraphType): GraphValue => ({
    type: ValueType.Graph,
    value,
});

const createError = (value: string): ErrorValue => ({
    type: ValueType.Error,
    value,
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

const expectCellLiteral = (args: Value[], index: number): CellLiteralValue => {
    return expectArg(args, index, ValueType.CellLiteral) as CellLiteralValue;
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

const getTimelapseValue = (
    cellId: CellId,
    step: number,
    timelapse: Timelapse,
) => {
    const value = timelapse.get(cellId);

    if (value !== undefined) {
        return value[step];
    }

    return undefined;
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

// eslint-disable-next-line @typescript-eslint/no-namespace
export namespace Functions {
    // IF (BOOLEAN, ANY, ANY)
    export const conditional = ({ args }: FuncProps): Value => {
        const condition = expectBoolean(args, 0);
        const subsequent = expectArg(args, 1);
        const alternate = expectArg(args, 2);

        return condition.value ? subsequent : alternate;
    };

    // AND (...BOOLEAN)
    export const and = ({ args }: FuncProps): Value => {
        const values = args.map((_, i) => expectBoolean(args, i));
        const falseValues = values.filter((value) => !value.value);
        const result = falseValues.length === 0;

        return createBoolean(result);
    };

    // OR (...BOOLEAN)
    export const or = ({ args }: FuncProps): Value => {
        const values = args.map((_, i) => expectBoolean(args, i));
        const trueValues = values.filter((value) => value.value);
        const result = trueValues.length !== 0;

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

    // MMIN (NUMBER, NUMBER)
    export const mmin = ({ args }: FuncProps): Value => {
        const value1 = expectNumber(args, 0);
        const value2 = expectNumber(args, 1);
        const result = Math.min(value1.value, value2.value);

        return createNumber(result);
    };

    // MMAX (NUMBER, NUMBER)
    export const mmax = ({ args }: FuncProps): Value => {
        const value1 = expectNumber(args, 0);
        const value2 = expectNumber(args, 1);
        const result = Math.max(value1.value, value2.value);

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
        const index = Math.floor(Math.random() * args.length);
        const result = expectArg(args, index);

        return result;
    };

    // CONCAT (...ANY)
    export const concat = ({ args }: FuncProps): Value => {
        let result = "";

        for (let i = 0; i < args.length; i++) {
            switch (args[i].type) {
                case ValueType.Number:
                    result += (args[i] as NumberValue).value;
                    break;
                case ValueType.Boolean:
                    result += (args[i] as BooleanValue).value
                        ? "TRUE"
                        : "FALSE";
                    break;
                case ValueType.String:
                    result += (args[i] as StringValue).value;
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

    // ROUND (STRING)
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
            return createNumber(-1);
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

        return createNumber(index);
    };

    // MIN (RANGE)
    export const min = ({ args }: FuncProps): Value => {
        const range = expectRange(args, 0);

        const min = range.value.reduce<number | undefined>((acc, value) => {
            if (value.type !== ValueType.Number) {
                return acc;
            }

            const numberValue = value as NumberValue;

            return acc === undefined
                ? numberValue.value
                : Math.min(acc, numberValue.value);
        }, undefined);

        return createNumber(min);
    };

    // MAX (RANGE)
    export const max = ({ args }: FuncProps): Value => {
        const range = expectRange(args, 0);

        const max = range.value.reduce<number | undefined>((acc, value) => {
            if (value.type !== ValueType.Number) {
                return acc;
            }

            const numberValue = value as NumberValue;

            return acc === undefined
                ? numberValue.value
                : Math.max(acc, numberValue.value);
        }, undefined);

        return createNumber(max);
    };

    // SUM (RANGE)
    export const sum = ({ args }: FuncProps): Value => {
        const range = expectRange(args, 0);

        const sum = range.value.reduce<number>((acc, value) => {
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
        const range = expectRange(args, 0);

        const sum = range.value.reduce<number>((acc, value) => {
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
        const range = expectRange(args, 0);

        const sum = range.value.reduce<[number, number]>(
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
        const range = expectRange(args, 0);

        const count = range.value.reduce<number>((acc, value) => {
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

    // PREV (CELL, ?NUMBER?)
    export const prev = ({ args, step, timelapse }: FuncProps): Value => {
        const cell = expectCellLiteral(args, 0);
        const offset =
            args.length === 2 ? expectNumber(args, 1) : createNumber(1);

        if (offset.value < 0) {
            return createError("Offset needs to be a positive number");
        }

        const cellId = SpreadsheetUtils.cellCoordsToId({
            ri: cell.value.ri,
            ci: cell.value.ci,
        });

        const value = getTimelapseValue(cellId, step - offset.value, timelapse);

        if (value === undefined) {
            return createNumber(0);
        }

        return value;
    };

    // STEP ()
    export const step = ({ step }: FuncProps): Value => {
        return createNumber(step);
    };

    // STEPS ()
    export const steps = ({ steps }: FuncProps): Value => {
        return createNumber(steps);
    };

    // TIMERANGE (CELL, NUMBER)
    export const timerange = ({ args, timelapse, step }: FuncProps): Value => {
        const cellLiteral = expectCellLiteral(args, 0);
        const depth = expectNumber(args, 1);

        const cellId = SpreadsheetUtils.cellCoordsToId(cellLiteral.value);

        const startStep = Math.max(0, step - depth.value);
        const endStep = step;

        const values: Value[] = [];

        for (
            let currentStep = startStep;
            currentStep <= endStep;
            currentStep++
        ) {
            const value = getTimelapseValue(cellId, currentStep, timelapse);
            if (!value) continue;
            values.push(value);
        }

        return createRange(values);
    };
}

// eslint-disable-next-line @typescript-eslint/no-namespace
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
        const graph = c.bubble(point, height, width) as ShapeType;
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
        const points = parsedPoints.map((_, i) => expectPoint(parsedPoints, i));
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

    // CATEGORICALCOORD (STRING | NUMBER, NUMBER | STRING)
    export const categoricalCoord = ({ args }: FuncProps): Value => {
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

    // RENDER (SHAPE)
    export const render = ({ args }: FuncProps): Value => {
        const shape = expectShape(args, 0);

        return createGraph(shape.value);
    };
}

export const SUPPORTED_FUNCTIONS = [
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

    "MMIN",
    "MMAX",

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

    "PREV",
    "STEP",
    "STEPS",
    "TIMERANGE",

    "SCALECONTINUOUS",
    "SCALECATEGORICAL",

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
    "CATEGORICALCOORD",

    "RENDER",
] as const;

export type FunctionName = (typeof SUPPORTED_FUNCTIONS)[number];

export const FUNCTIONS_INFO: {
    [key in FunctionName]: {
        name: string;
        description: string;
        example: string;
    };
} = {
    ABS: {
        name: "ABS",
        description: "Returns the absolute value of a number",
        example: "= ABS(-12.5)",
    },
    FLOOR: {
        name: "FLOOR",
        description: "Returns the floor value of a number",
        example: "= FLOOR(10.8)",
    },
    CEILING: {
        name: "CEILING",
        description: "Returns the ceiling value of a number",
        example: "= CEILING(6.2)",
    },
    POWER: {
        name: "POWER",
        description: "Returns the power of a number",
        example: "= POWER(2, 3)",
    },
    PI: {
        name: "PI",
        description: "Returns the value of pi",
        example: "= PI()",
    },
    SIN: {
        name: "SIN",
        description: "Returns the sine of a number",
        example: "= SIN(45)",
    },
    COS: {
        name: "COS",
        description: "Returns the cosine of a number",
        example: "= COS(45)",
    },
    TAN: {
        name: "TAN",
        description: "Returns the tangent of a number",
        example: "= TAN(45)",
    },
    RADIANS: {
        name: "RADIANS",
        description: "Returns the value of pi",
        example: "= RADIANS(180)",
    },
    LOG: {
        name: "LOG",
        description: "Returns the logarithm of a number",
        example: "= LOG(15)",
    },
    EXP: {
        name: "EXP",
        description: "Returns the exponential of a number",
        example: "= EXP(12)",
    },
    SQRT: {
        name: "SQRT",
        description: "Returns the square root of a number",
        example: "= SQRT(9)",
    },
    ROUND: {
        name: "ROUND",
        description: "Returns the rounded value of a number",
        example: "= ROUND(10.583, 2)",
    },
    NORM: {
        name: "NORM",
        description: "Returns the normal distribution value of a number",
        example: "= NORM()",
    },
    MMIN: {
        name: "MMIN",
        description: "Returns the minimum value of a number",
        example: "= MMIN(10, 20, 30)",
    },
    MMAX: {
        name: "MMAX",
        description: "Returns the maximum value of a number",
        example: "= MMAX(10, 20, 30)",
    },
    RAND: {
        name: "RAND",
        description: "Returns a random number between 0 and 1",
        example: "= RAND()",
    },
    RANDBETWEEN: {
        name: "RANDBETWEEN",
        description: "Returns a random number between two numbers",
        example: "= RANDBETWEEN(5, 12)",
    },
    CHOICE: {
        name: "CHOICE",
        description: "Returns a random value from a list of values",
        example: "= CHOICE(10, 20, 30)",
    },
    MIN: {
        name: "MIN",
        description: "Returns the minimum value of a list of numbers",
        example: "= MIN(A2:A5)",
    },
    MAX: {
        name: "MAX",
        description: "Returns the maximum value of a list of numbers",
        example: "= MAX(A2:A5)",
    },
    SUM: {
        name: "SUM",
        description: "Returns the sum of a list of numbers",
        example: "= SUM(A2:A5)",
    },
    PRODUCT: {
        name: "PRODUCT",
        description: "Returns the product of a list of numbers",
        example: "= PRODUCT(A2:A5)",
    },
    AVERAGE: {
        name: "AVERAGE",
        description: "Returns the average of a list of numbers",
        example: "= AVERAGE(A2:A5)",
    },
    COUNT: {
        name: "COUNT",
        description: "Returns the number of values in a list",
        example: "= COUNT(A2:A5)",
    },
    COUNTIF: {
        name: "COUNTIF",
        description:
            "Returns the number of values in a list that meet a condition",
        example: "= COUNTIF(A2:A5, TRUE)",
    },
    IF: {
        name: "IF",
        description: "Returns a value based on a condition",
        example: "= IF(10 > 20, 'Yes', 'No')",
    },
    AND: {
        name: "AND",
        description: "Returns a value based on a condition",
        example: "= AND(10 > 20, TRUE)",
    },
    OR: {
        name: "OR",
        description: "Returns a value based on a condition",
        example: "= OR(10 > 20, FALSE)",
    },
    INDEX: {
        name: "INDEX",
        description: "Returns the index of a value in a list",
        example: "= INDEX(A2:A5, 2)",
    },
    MATCH: {
        name: "MATCH",
        description: "Returns the index of a value in a list",
        example: '= MATCH("ID", A2:A5)',
    },
    CONCAT: {
        name: "CONCAT",
        description: "Returns a concatenated string of a list of values",
        example: '= CONCAT("Hello", "World", "!")',
    },
    LEFT: {
        name: "LEFT",
        description: "Returns the left part of a string",
        example: '= LEFT("Hello", 5)',
    },
    RIGHT: {
        name: "RIGHT",
        description: "Returns the right part of a string",
        example: '= RIGHT("Hello", 5)',
    },
    MID: {
        name: "MID",
        description: "Returns the middle part of a string",
        example: '= MID("Hello", 1, 5)',
    },
    LEN: {
        name: "LEN",
        description: "Returns the length of a string",
        example: '= LEN("Hello")',
    },
    PREV: {
        name: "PREV",
        description: "Returns the previous value of a cell",
        example: "= PREV(A2, 3)",
    },
    STEP: {
        name: "STEP",
        description: "Returns the current step of a simulation",
        example: "= STEP()",
    },
    STEPS: {
        name: "STEPS",
        description: "Returns the total number of steps of a simulation",
        example: "= STEPS()",
    },
    TIMERANGE: {
        name: "TIMERANGE",
        description: "Returns the time range of a simulation",
        example: "= TIMERANGE(A2, 5)",
    },
    SCALECONTINUOUS: {
        name: "SCALECONTINUOUS",
        description: "Returns a continuous scale",
        example: "= SCALECONTINUOUS(10, 20)",
    },
    SCALECATEGORICAL: {
        name: "SCALECATEGORICAL",
        description: "Returns a categorical scale",
        example: "= SCALECATEGORICAL(10, 20)",
    },
    TEXT: {
        name: "TEXT",
        description: "Returns a text value",
        example: '= TEXT("Hello")',
    },
    BUBBLE: {
        name: "BUBBLE",
        description: "Returns a bubble chart",
        example: "= BUBBLE(10, 20, 30)",
    },
    SHAPE: {
        name: "SHAPE",
        description: "Returns a shape",
        example: "= SHAPE(10, 20, 30)",
    },
    LINE: {
        name: "LINE",
        description: "Returns a line",
        example: "= LINE(10, 20, 30)",
    },
    COLUMN: {
        name: "COLUMN",
        description: "Returns a column",
        example: "= COLUMN(10, 20, 30)",
    },
    BAR: {
        name: "BAR",
        description: "Returns a bar",
        example: "= BAR(10, 20, 30)",
    },
    FILLCOLOR: {
        name: "FILLCOLOR",
        description: "Returns a fill color",
        example: '= FILLCOLOR("red")',
    },
    STROKECOLOR: {
        name: "STROKECOLOR",
        description: "Returns a stroke color",
        example: '= STROKECOLOR("red")',
    },
    FONT: {
        name: "FONT",
        description: "Returns a font",
        example: '= FONT("Arial")',
    },
    NEST: {
        name: "NEST",
        description: "Returns a nest",
        example: "= NEST(10, 20, 30)",
    },
    NESTX: {
        name: "NESTX",
        description: "Returns a nest x",
        example: "= NESTX(10, 20, 30)",
    },
    NESTY: {
        name: "NESTY",
        description: "Returns a nest y",
        example: "= NESTY(10, 20, 30)",
    },
    SCALE: {
        name: "SCALE",
        description: "Returns a scale",
        example: "= SCALE(10, 20, 30)",
    },
    SCALEX: {
        name: "SCALEX",
        description: "Returns a scale x",
        example: "= SCALEX(10, 20, 30)",
    },
    SCALEY: {
        name: "SCALEY",
        description: "Returns a scale y",
        example: "= SCALEY(10, 20, 30)",
    },
    PADDING: {
        name: "PADDING",
        description: "Returns a padding",
        example: "= PADDING(10, 20, 30, 40)",
    },
    OVERLAY: {
        name: "OVERLAY",
        description: "Returns an overlay",
        example: "= OVERLAY(10, 20, 30)",
    },
    AXES: {
        name: "AXES",
        description: "Returns an axes",
        example: '= AXES("x", "y")',
    },
    POINT: {
        name: "POINT",
        description: "Returns a point",
        example: "= POINT(10, 20)",
    },
    CATEGORICALCOORD: {
        name: "CATEGORICALCOORD",
        description: "Returns a categorical coord",
        example: '= CATEGORICALCOORD("x", 10)',
    },
    RENDER: {
        name: "RENDER",
        description: "Returns a render",
        example: "= RENDER(A2)",
    },
};

export const FUNCTIONS_INFO_LIST = Object.values(FUNCTIONS_INFO) as {
    name: string;
    description: string;
    example: string;
}[];

export const FUNCTIONS: { [key in FunctionName]: FuncCall } = {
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

    MMIN: Functions.mmin,
    MMAX: Functions.mmax,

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

    PREV: Functions.prev,
    STEP: Functions.step,
    STEPS: Functions.steps,
    TIMERANGE: Functions.timerange,

    SCALECONTINUOUS: GraphFunctions.scaleContinuous,
    SCALECATEGORICAL: GraphFunctions.scaleCategorical,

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
    CATEGORICALCOORD: GraphFunctions.categoricalCoord,

    RENDER: GraphFunctions.render,
};
