"use client";

import { useEffect, useRef } from "react";
import {
    CANVAS_COLS,
    CANVAS_HEIGHT,
    CANVAS_ROWS,
    CANVAS_WIDTH,
    CELL_HEIGHT,
    CELL_WIDTH,
    HORIZONTAL_CANVAS_COUNT,
    VERTICAL_CANVAS_COUNT,
} from "../spreadsheet.constants";

export interface Canvas {
    row: number;
    col: number;
    index: number;
}

/**
 * Component that renders one spreadsheet canvas and its grid lines
 * @param row row index of the canvas
 * @param col column index of the canvas
 * @param index global index of the canvas
 */
export const SpreadsheetCanvas = ({ row, col }: Canvas) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext("2d");
        if (!context) return;

        const dpr = window.devicePixelRatio || 1;

        canvas.width = CANVAS_WIDTH * dpr;
        canvas.height = CANVAS_HEIGHT * dpr;
        canvas.style.width = `${CANVAS_WIDTH}px`;
        canvas.style.height = `${CANVAS_HEIGHT}px`;

        context.scale(dpr, dpr);
        context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        context.strokeStyle = "rgba(0, 0, 0, 0.2)";
        context.lineWidth = 0.5;

        // calculate if this canvas is at the edge of the entire grid
        const isLeftMost = col === 0;
        const isRightMost = col === HORIZONTAL_CANVAS_COUNT - 1;
        const isTopMost = row === 0;
        const isBottoMmost = row === VERTICAL_CANVAS_COUNT - 1;

        // iterate over columns and render the column grid lines
        for (let col = 0; col <= CANVAS_COLS; col++) {
            // skip the left-most line if this is the left-most canvas
            if (col === 0 && isLeftMost) continue;
            // skip the right-most line if this is the right-most canvas
            if (col === CANVAS_COLS && isRightMost) continue;

            const x = col * CELL_WIDTH;

            context.beginPath();
            context.moveTo(x, 0);
            context.lineTo(x, CANVAS_HEIGHT);
            context.stroke();
        }

        // iterate over rows and render the row grid lines
        for (let row = 0; row <= CANVAS_ROWS; row++) {
            // skip the top-most line if this is the top-most canvas
            if (row === 0 && isTopMost) continue;
            // skip the bottom-most line if this is the bottom-most canvas
            if (row === CANVAS_ROWS && isBottoMmost) continue;

            const y = row * CELL_HEIGHT - 0.5;

            context.beginPath();
            context.moveTo(0, y);
            context.lineTo(CANVAS_WIDTH, y);
            context.stroke();
        }
    }, [row, col]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute z-10"
            style={{
                top: row * CANVAS_HEIGHT,
                left: col * CANVAS_WIDTH,
                width: CANVAS_WIDTH,
                height: CANVAS_HEIGHT,
            }}
        />
    );
};
