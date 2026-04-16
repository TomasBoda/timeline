import {
    CategoricalCoord,
    FuncProps,
    PointValue,
    ScaleType,
    ShapeType,
    Value,
    ValueType,
} from "@/core/spreadsheet-engine/runtime";
// @ts-ignore
import { compost as c, scale as s } from "compostjs";
import {
    createCategoricalCoord,
    createPoint,
    createScale,
    createShape,
    expectCategoricalCoord,
    expectNumber,
    expectPoint,
    expectScale,
    expectShape,
    expectString,
    parseArgs,
} from "./utils";

export namespace GraphFunctions {
    // IMAGE (STRING, NUMBER, NUMBER)
    export const image = ({ args }: FuncProps): Value => {
        const image = expectString(args, 0);
        const point1 = expectPoint(args, 1);
        const point2 = expectPoint(args, 2);

        const shape = c.image(
            image.value,
            [point1.value.x, point1.value.y],
            [point2.value.x, point2.value.y],
        ) as ShapeType;
        return createShape(shape, "IMAGE");
    };

    // ASPECTRATIO (STRING, SHAPE)
    export const aspectRatio = ({ args }: FuncProps): Value => {
        const image = expectString(args, 0);
        const shape = expectShape(args, 1);

        const graph = c.preserveAspectRatio(
            image.value,
            shape.value,
        ) as ShapeType;

        return createShape(graph, "ASPECTRATIO");
    };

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
            // hotfix for number overflow that caused app freeze
            x = Number(expectNumber(args, 0).value.toFixed(5));
        } else {
            x = expectCategoricalCoord(args, 0).value;
        }

        if (args[1].type === ValueType.Number) {
            // hotfix for number overflow that caused app freeze
            y = Number(expectNumber(args, 1).value.toFixed(5));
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
