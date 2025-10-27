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

        const dpr = window.devicePixelRatio || 1;

        canvas.width = canvasWidth * dpr;
        canvas.height = canvasHeight * dpr;
        canvas.style.width = `${canvasWidth}px`;
        canvas.style.height = `${canvasHeight}px`;

        context.scale(dpr, dpr);
        context.clearRect(0, 0, canvasWidth, canvasHeight);

        context.strokeStyle = "rgb(200, 200, 200)";
        context.lineWidth = 0.5;

        // Draw vertical lines (columns), skip first column border if at start
        for (let col = 0; col <= cols; col++) {
            // Skip the first column border (leftmost) to avoid overlap with sticky indicators
            if (col === 0 && startCol === 0) continue;

            const x = col * CELL_WIDTH - 0.5;
            context.beginPath();
            context.moveTo(x, 0);
            context.lineTo(x, canvasHeight);
            context.stroke();
        }

        // Draw horizontal lines (rows), skip first row border if at start
        for (let row = 0; row <= rows; row++) {
            // Skip the first row border (topmost) to avoid overlap with sticky indicators
            if (row === 0 && startRow === 0) continue;

            const y = row * CELL_HEIGHT - 0.5;
            context.beginPath();
            context.moveTo(0, y);
            context.lineTo(canvasWidth, y);
            context.stroke();
        }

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

            const selectionOverlaps =
                minRow < endRow &&
                maxRow >= startRow &&
                minCol < endCol &&
                maxCol >= startCol;

            if (selectionOverlaps) {
                const canvasStartRow = Math.max(minRow, startRow);
                const canvasEndRow = Math.min(maxRow + 1, endRow);
                const canvasStartCol = Math.max(minCol, startCol);
                const canvasEndCol = Math.min(maxCol + 1, endCol);

                if (
                    selection.startCell.ri !== selection.endCell.ri ||
                    selection.startCell.ci !== selection.endCell.ci
                ) {
                    context.fillStyle = "rgba(140, 108, 209, 0.1)";
                    context.fillRect(
                        (canvasStartCol - startCol) * CELL_WIDTH - 0.5,
                        (canvasStartRow - startRow) * CELL_HEIGHT - 0.5,
                        (canvasEndCol - canvasStartCol) * CELL_WIDTH,
                        (canvasEndRow - canvasStartRow) * CELL_HEIGHT,
                    );
                }

                if (
                    selection.startCell.ri >= startRow &&
                    selection.startCell.ri < endRow &&
                    selection.startCell.ci >= startCol &&
                    selection.startCell.ci < endCol
                ) {
                    context.strokeStyle = "rgb(140, 108, 209)";
                    context.lineWidth = 2;

                    // Adjust position to account for line width to prevent clipping
                    const borderOffset = 1; // Half of lineWidth
                    const x =
                        (selection.startCell.ci - startCol) * CELL_WIDTH +
                        borderOffset -
                        0.5;
                    const y =
                        (selection.startCell.ri - startRow) * CELL_HEIGHT +
                        borderOffset -
                        0.5;
                    const width = CELL_WIDTH - borderOffset * 2;
                    const height = CELL_HEIGHT - borderOffset * 2;

                    context.strokeRect(x, y, width, height);
                }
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
