/**
 * Mock implementation of compostjs for testing
 * This mock provides the same API as compostjs but with simplified implementations
 * that don't require DOM or canvas rendering.
 */

// Mock shape type - just return the input as a mock shape object
const createMockShape = (data: any): any => ({
    __mockShape: true,
    data,
});

// Mock scale type - just return the input as a mock scale object
const createMockScale = (data: any): any => ({
    __mockScale: true,
    data,
});

// Mock compost object with all methods used in the codebase
export const compost = {
    shape: (points: number[][]): any => {
        return createMockShape({ type: "shape", points });
    },

    line: (points: number[][]): any => {
        return createMockShape({ type: "line", points });
    },

    text: (x: number, y: number, content: string, ...args: any[]): any => {
        return createMockShape({
            type: "text",
            x,
            y,
            content,
            ...args,
        });
    },

    bubble: (point: any, height: number, width: number): any => {
        return createMockShape({
            type: "bubble",
            point,
            height,
            width,
        });
    },

    column: (name: string, size: number): any => {
        return createMockShape({
            type: "column",
            name,
            size,
        });
    },

    bar: (size: number, name: string): any => {
        return createMockShape({
            type: "bar",
            size,
            name,
        });
    },

    fillColor: (color: string, shape: any): any => {
        return createMockShape({
            type: "fillColor",
            color,
            shape,
        });
    },

    strokeColor: (color: string, shape: any): any => {
        return createMockShape({
            type: "strokeColor",
            color,
            shape,
        });
    },

    font: (font: string, color: string, shape: any): any => {
        return createMockShape({
            type: "font",
            font,
            color,
            shape,
        });
    },

    nest: (
        xStart: number,
        xEnd: number,
        yStart: number,
        yEnd: number,
        shape: any,
    ): any => {
        return createMockShape({
            type: "nest",
            xStart,
            xEnd,
            yStart,
            yEnd,
            shape,
        });
    },

    nestX: (start: number | any, end: number | any, shape: any): any => {
        return createMockShape({
            type: "nestX",
            start,
            end,
            shape,
        });
    },

    nestY: (start: number | any, end: number | any, shape: any): any => {
        return createMockShape({
            type: "nestY",
            start,
            end,
            shape,
        });
    },

    scale: (scaleX: any, scaleY: any, shape: any): any => {
        return createMockShape({
            type: "scale",
            scaleX,
            scaleY,
            shape,
        });
    },

    scaleX: (scale: any, shape: any): any => {
        return createMockShape({
            type: "scaleX",
            scale,
            shape,
        });
    },

    scaleY: (scale: any, shape: any): any => {
        return createMockShape({
            type: "scaleY",
            scale,
            shape,
        });
    },

    padding: (
        top: number,
        right: number,
        bottom: number,
        left: number,
        shape: any,
    ): any => {
        return createMockShape({
            type: "padding",
            top,
            right,
            bottom,
            left,
            shape,
        });
    },

    overlay: (shapes: any[]): any => {
        return createMockShape({
            type: "overlay",
            shapes,
        });
    },

    axes: (config: string, shape: any): any => {
        return createMockShape({
            type: "axes",
            config,
            shape,
        });
    },

    render: (canvasId: string, graphValue: any): void => {
        // Mock render function - in tests, we don't need to actually render to canvas
        // This is a no-op for testing purposes
        if (typeof document !== "undefined") {
            const container = document.getElementById(canvasId);
            if (container) {
                // Optionally set some test data attribute for verification
                container.setAttribute("data-rendered", "true");
                container.setAttribute(
                    "data-graph-value",
                    JSON.stringify(graphValue),
                );
            }
        }
    },
};

// Mock scale object with continuous and categorical methods
export const scale = {
    continuous: (min: number, max: number): any => {
        return createMockScale({
            type: "continuous",
            min,
            max,
        });
    },

    categorical: (names: string[]): any => {
        return createMockScale({
            type: "categorical",
            names,
        });
    },
};
