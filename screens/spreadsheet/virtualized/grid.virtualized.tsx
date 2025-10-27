"use client";

import { useSelection } from "@/hooks/useSelection";
import { RefObject, useCallback, useEffect, useMemo, useState } from "react";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
    SPREADSHEET_COLS,
    SPREADSHEET_ROWS,
} from "../spreadsheet.constants";
import { GridCanvas } from "./grid.canvas";
import { GridCell } from "./grid.cell";
import { CellData } from "../spreadsheet.component";
import { CellCoords } from "../spreadsheet.model";

const CANVAS_ROWS = 50;
const CANVAS_COLS = 50;
const BUFFER_SIZE = 2;

export interface VirtualizedGridProps {
    containerRef?: RefObject<HTMLDivElement>;
    data: CellData[];
    onCellClick: (coords: CellCoords) => void;
    onKeyDown: (event: React.KeyboardEvent) => void;
}

export const VirtualizedGrid = ({
    containerRef,
    data,
    onCellClick,
    onKeyDown,
}: VirtualizedGridProps) => {
    const [scrollPosition, setScrollPosition] = useState({ x: 0, y: 0 });
    const [containerSize, setContainerSize] = useState({
        width: 0,
        height: 0,
    });

    const { startCell, endCell, isSelecting, setSelection } = useSelection();

    // Calculate visible canvas range
    const getVisibleRange = useCallback(() => {
        const startRow = Math.max(
            0,
            Math.floor(scrollPosition.y / CELL_HEIGHT) - BUFFER_SIZE,
        );
        const endRow = Math.min(
            SPREADSHEET_ROWS,
            Math.ceil((scrollPosition.y + containerSize.height) / CELL_HEIGHT) +
                BUFFER_SIZE,
        );
        const startCol = Math.max(
            0,
            Math.floor(scrollPosition.x / CELL_WIDTH) - BUFFER_SIZE,
        );
        const endCol = Math.min(
            SPREADSHEET_COLS,
            Math.ceil((scrollPosition.x + containerSize.width) / CELL_WIDTH) +
                BUFFER_SIZE,
        );

        return { startRow, endRow, startCol, endCol };
    }, [scrollPosition, containerSize]);

    // Handle scroll events
    const handleScroll = useCallback(() => {
        if (containerRef.current) {
            setScrollPosition({
                x: containerRef.current.scrollLeft,
                y: containerRef.current.scrollTop,
            });
        }
    }, [containerRef]);

    // Handle resize events
    const handleResize = useCallback(() => {
        if (containerRef.current) {
            setContainerSize({
                width: containerRef.current.clientWidth,
                height: containerRef.current.clientHeight,
            });
        }
    }, [containerRef]);

    // Calculate cell coordinates from mouse position
    const getCellFromMousePosition = useCallback(
        (clientX: number, clientY: number) => {
            if (!containerRef.current) return null;

            const rect = containerRef.current.getBoundingClientRect();
            const x = clientX - rect.left + scrollPosition.x;
            const y = clientY - rect.top + scrollPosition.y;

            const col = Math.floor(x / CELL_WIDTH);
            const row = Math.floor(y / CELL_HEIGHT);

            // Clamp to valid range
            const ci = Math.max(0, Math.min(col, SPREADSHEET_COLS - 1));
            const ri = Math.max(0, Math.min(row, SPREADSHEET_ROWS - 1));

            return { ri, ci };
        },
        [scrollPosition, containerRef],
    );

    // Handle mouse down (start selection)
    const handleMouseDown = useCallback(
        (e: React.MouseEvent) => {
            const cell = getCellFromMousePosition(e.clientX, e.clientY);

            onCellClick(cell);

            if (cell) {
                setSelection(
                    { ri: cell.ri, ci: cell.ci },
                    { ri: cell.ri, ci: cell.ci },
                    true,
                );
            }
        },
        [getCellFromMousePosition, setSelection, onCellClick],
    );

    // Handle mouse move (update selection while dragging)
    const handleMouseMove = useCallback(
        (e: React.MouseEvent) => {
            if (isSelecting && startCell) {
                const cell = getCellFromMousePosition(e.clientX, e.clientY);
                if (cell) {
                    setSelection(startCell, { ri: cell.ri, ci: cell.ci }, true);
                }
            }
        },
        [isSelecting, startCell, getCellFromMousePosition, setSelection],
    );

    // Handle mouse up (end selection)
    const handleMouseUp = useCallback(() => {
        if (startCell && endCell) {
            setSelection(startCell, endCell, false);
        }
    }, [startCell, endCell, setSelection]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        handleResize();
        handleScroll();

        container.addEventListener("scroll", handleScroll);
        window.addEventListener("resize", handleResize);

        return () => {
            container.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleResize);
        };
    }, [handleScroll, handleResize, containerRef]);

    const { startRow, endRow, startCol, endCol } = getVisibleRange();

    const visibleCanvases = [];

    for (let row = startRow; row < endRow; row += CANVAS_ROWS) {
        for (let col = startCol; col < endCol; col += CANVAS_COLS) {
            const canvasEndRow = Math.min(row + CANVAS_ROWS, endRow);
            const canvasEndCol = Math.min(col + CANVAS_COLS, endCol);

            visibleCanvases.push(
                <GridCanvas
                    key={`${row}-${col}`}
                    startRow={row}
                    endRow={canvasEndRow}
                    startCol={col}
                    endCol={canvasEndCol}
                />,
            );
        }
    }

    // Generate cell divs only for cells with content that are visible

    const visibleCellDivs = useMemo(() => {
        return data
            .filter((cell) => {
                return (
                    cell.ri >= startRow &&
                    cell.ri < endRow &&
                    cell.ci >= startCol &&
                    cell.ci < endCol
                );
            })
            .map((cell) => (
                <GridCell key={`${cell.ri},${cell.ci}`} {...cell} />
            ));
    }, [data, startRow, endRow, startCol, endCol]);

    return (
        <div
            ref={containerRef}
            className="relative h-full w-full overflow-auto select-none"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            tabIndex={-1}
            onKeyDown={onKeyDown}
        >
            <div
                style={{
                    width: `${SPREADSHEET_COLS * CELL_WIDTH}px`,
                    height: `${SPREADSHEET_ROWS * CELL_HEIGHT}px`,
                    position: "relative",
                }}
            >
                {visibleCanvases}
                {visibleCellDivs}
            </div>
        </div>
    );
};
