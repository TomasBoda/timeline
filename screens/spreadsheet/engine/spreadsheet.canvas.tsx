"use client";

import { useEffect, useRef } from "react";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
    HORIZONTAL_CANVAS_COUNT,
    VERTICAL_CANVAS_COUNT,
} from "../spreadsheet.constants";

export interface Canvas {
    row: number;
    col: number;
    index: number;
    top: number;
    left: number;
    width: number;
    height: number;
}

/**
 * Component that renders one spreadsheet canvas and its grid lines
 * @param row row index of the canvas
 * @param col column index of the canvas
 * @param top top position of the canvas in pixels
 * @param left left position of the canvas in pixels
 * @param width width of the canvas in pixels
 * @param height height of the canvas in pixels
 */
export const SpreadsheetCanvas = ({
    row,
    col,
    top,
    left,
    width,
    height,
}: Canvas) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext("2d");
        if (!context) return;

        const dpr = window.devicePixelRatio || 1;
        const canvasWidth = width;
        const canvasHeight = height;

        canvas.width = canvasWidth * dpr;
        canvas.height = canvasHeight * dpr;
        canvas.style.width = `${canvasWidth}px`;
        canvas.style.height = `${canvasHeight}px`;

        context.scale(dpr, dpr);
        context.clearRect(0, 0, canvasWidth, canvasHeight);

        context.strokeStyle = "rgba(0, 0, 0, 0.2)";
        context.lineWidth = 0.5;

        const colsInCanvas = Math.floor(canvasWidth / CELL_WIDTH);
        const rowsInCanvas = Math.floor(canvasHeight / CELL_HEIGHT);

        // calculate if this canvas is at the edge of the entire grid
        const isLeftMost = col === 0;
        const isRightMost = col === HORIZONTAL_CANVAS_COUNT - 1;
        const isTopMost = row === 0;
        const isBottoMmost = row === VERTICAL_CANVAS_COUNT - 1;

        // iterate over columns and render the column grid lines
        for (let col = 0; col <= colsInCanvas; col++) {
            // skip the left-most line if this is the left-most canvas
            if (col === 0 && isLeftMost) continue;
            // skip the right-most line if this is the right-most canvas
            if (col === colsInCanvas && isRightMost) continue;

            const x = col * CELL_WIDTH;

            context.beginPath();
            context.moveTo(x, 0);
            context.lineTo(x, canvasHeight);
            context.stroke();
        }

        // iterate over rows and render the row grid lines
        for (let row = 0; row <= rowsInCanvas; row++) {
            // skip the top-most line if this is the top-most canvas
            if (row === 0 && isTopMost) continue;
            // skip the bottom-most line if this is the bottom-most canvas
            if (row === rowsInCanvas && isBottoMmost) continue;

            const y = row * CELL_HEIGHT - 0.5;

            context.beginPath();
            context.moveTo(0, y);
            context.lineTo(canvasWidth, y);
            context.stroke();
        }
    }, [width, height, row, col]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute z-10"
            style={{ top, left, width, height }}
        />
    );
};
