"use client";

import { useEffect, useRef } from "react";
import {
    CANVAS_COLS,
    CANVAS_ROWS,
    CELL_HEIGHT,
    CELL_WIDTH,
    COLS,
    ROWS,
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

        context.strokeStyle = "rgb(200, 200, 200)";
        context.lineWidth = 0.5;

        const colsInCanvas = Math.floor(canvasWidth / CELL_WIDTH);
        const rowsInCanvas = Math.floor(canvasHeight / CELL_HEIGHT);

        // Calculate if this canvas is at the edge of the entire grid
        const maxCols = Math.ceil(COLS / CANVAS_COLS);
        const maxRows = Math.ceil(ROWS / CANVAS_ROWS);

        const isLeftMost = col === 0;
        const isRightMost = col === maxCols - 1;
        const isTopMost = row === 0;
        const isBottoMmost = row === maxRows - 1;

        for (let col = 0; col <= colsInCanvas; col++) {
            // Skip the leftmost line if this is the leftmost canvas
            if (col === 0 && isLeftMost) continue;
            // Skip the rightmost line if this is the rightmost canvas
            if (col === colsInCanvas && isRightMost) continue;

            const x = col * CELL_WIDTH;

            context.beginPath();
            context.moveTo(x, 0);
            context.lineTo(x, canvasHeight);
            context.stroke();
        }

        for (let row = 0; row <= rowsInCanvas; row++) {
            // Skip the topmost line if this is the topmost canvas
            if (row === 0 && isTopMost) continue;
            // Skip the bottommost line if this is the bottommost canvas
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
            className="absolute"
            style={{ top, left, width, height }}
        />
    );
};
