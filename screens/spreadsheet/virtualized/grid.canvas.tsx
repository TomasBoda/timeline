"use client";

import { useSelection } from "@/hooks/useSelection";
import { useEffect, useRef } from "react";
import { CELL_HEIGHT, CELL_WIDTH } from "../spreadsheet.constants";

interface GridCanvasProps {
    startRow: number;
    endRow: number;
    startCol: number;
    endCol: number;
}

// Individual grid canvas component
export const GridCanvas = ({
    startRow,
    endRow,
    startCol,
    endCol,
}: GridCanvasProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const selection = useSelection();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext("2d");
        if (!context) return;

        const rows = endRow - startRow;
        const cols = endCol - startCol;
        const canvasWidth = cols * CELL_WIDTH;
        const canvasHeight = rows * CELL_HEIGHT;

        // Get device pixel ratio for crisp rendering
        const dpr = window.devicePixelRatio || 1;

        // Set canvas size with device pixel ratio
        canvas.width = canvasWidth * dpr;
        canvas.height = canvasHeight * dpr;
        canvas.style.width = `${canvasWidth}px`;
        canvas.style.height = `${canvasHeight}px`;

        // Scale context for crisp rendering
        context.scale(dpr, dpr);
        // Clear canvas
        context.clearRect(0, 0, canvasWidth, canvasHeight);

        // Set grid style
        context.strokeStyle = "rgb(0, 0, 0, 0.2)";
        context.lineWidth = 0.5;

        // Draw vertical lines
        for (let col = 0; col <= cols; col++) {
            const x = col * CELL_WIDTH;
            context.beginPath();
            context.moveTo(x, 0);
            context.lineTo(x, canvasHeight);
            context.stroke();
        }

        // Draw horizontal lines
        for (let row = 0; row <= rows; row++) {
            const y = row * CELL_HEIGHT;
            context.beginPath();
            context.moveTo(0, y);
            context.lineTo(canvasWidth, y);
            context.stroke();
        }

        // Draw selection overlay if there's a selection
        if (selection.startCell && selection.endCell) {
            const minRow = Math.min(
                selection.startCell.ri,
                selection.endCell.ri,
            );
            const maxRow = Math.max(
                selection.startCell.ri,
                selection.endCell.ri,
            );
            const minCol = Math.min(
                selection.startCell.ci,
                selection.endCell.ci,
            );
            const maxCol = Math.max(
                selection.startCell.ci,
                selection.endCell.ci,
            );

            // Check if selection overlaps with this canvas
            const selectionOverlaps =
                minRow < endRow &&
                maxRow >= startRow &&
                minCol < endCol &&
                maxCol >= startCol;

            if (selectionOverlaps) {
                // Calculate selection bounds relative to this canvas
                const canvasStartRow = Math.max(minRow, startRow);
                const canvasEndRow = Math.min(maxRow + 1, endRow);
                const canvasStartCol = Math.max(minCol, startCol);
                const canvasEndCol = Math.min(maxCol + 1, endCol);

                // Draw selection overlay
                context.fillStyle = "rgba(140, 108, 209, 0.2)"; // Blue with transparency
                context.fillRect(
                    (canvasStartCol - startCol) * CELL_WIDTH,
                    (canvasStartRow - startRow) * CELL_HEIGHT,
                    (canvasEndCol - canvasStartCol) * CELL_WIDTH,
                    (canvasEndRow - canvasStartRow) * CELL_HEIGHT,
                );

                // Draw selection border
                context.strokeStyle = "rgb(140, 108, 209)";
                context.lineWidth = 1;
                context.strokeRect(
                    (canvasStartCol - startCol) * CELL_WIDTH,
                    (canvasStartRow - startRow) * CELL_HEIGHT,
                    (canvasEndCol - canvasStartCol) * CELL_WIDTH,
                    (canvasEndRow - canvasStartRow) * CELL_HEIGHT,
                );
            }
        }
    }, [
        startRow,
        endRow,
        startCol,
        endCol,
        selection.startCell,
        selection.endCell,
    ]);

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
