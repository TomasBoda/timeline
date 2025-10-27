"use client";

import { useEffect, useRef } from "react";
import { CELL_HEIGHT, CELL_WIDTH } from "../spreadsheet.constants";

interface GridCanvasProps {
    startRow: number;
    endRow: number;
    startCol: number;
    endCol: number;
}

export const GridCanvas = ({
    startRow,
    endRow,
    startCol,
    endCol,
}: GridCanvasProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext("2d");
        if (!context) return;

        const rows = endRow - startRow;
        const cols = endCol - startCol;
        const canvasWidth = cols * CELL_WIDTH;
        const canvasHeight = rows * CELL_HEIGHT;

        const dpr = window.devicePixelRatio || 1;

        canvas.width = canvasWidth * dpr;
        canvas.height = canvasHeight * dpr;
        canvas.style.width = `${canvasWidth}px`;
        canvas.style.height = `${canvasHeight}px`;

        context.scale(dpr, dpr);
        context.clearRect(0, 0, canvasWidth, canvasHeight);

        context.strokeStyle = "rgb(200, 200, 200)";
        context.lineWidth = 0.5;

        for (let col = 0; col <= cols; col++) {
            if (col === 0 && startCol === 0) continue;

            const x = col * CELL_WIDTH - 0.5;
            context.beginPath();
            context.moveTo(x, 0);
            context.lineTo(x, canvasHeight);
            context.stroke();
        }

        for (let row = 0; row <= rows; row++) {
            if (row === 0 && startRow === 0) continue;

            const y = row * CELL_HEIGHT - 0.5;
            context.beginPath();
            context.moveTo(0, y);
            context.lineTo(canvasWidth, y);
            context.stroke();
        }
    }, [startRow, endRow, startCol, endCol]);

    const left = startCol * CELL_WIDTH;
    const top = startRow * CELL_HEIGHT;
    const width = (endCol - startCol) * CELL_WIDTH;
    const height = (endRow - startRow) * CELL_HEIGHT;

    return (
        <canvas
            ref={canvasRef}
            className="absolute bg-white"
            style={{ left, top, width, height }}
        />
    );
};
