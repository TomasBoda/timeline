"use client";

import { useSelection } from "@/hooks/useSelection";
import {
    forwardRef,
    RefObject,
    useCallback,
    useEffect,
    useImperativeHandle,
    useRef,
    useState,
} from "react";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
    SPREADSHEET_COLS,
    SPREADSHEET_ROWS,
} from "../spreadsheet.constants";
import { GridCanvas } from "./grid.canvas";
import { CellData, GridCell } from "./grid.cell";

const CANVAS_ROWS = 50;
const CANVAS_COLS = 50;
const BUFFER_SIZE = 10;

export interface VirtualizedGridProps {
    containerRef?: RefObject<HTMLDivElement>;
    data: { ri: number; ci: number; value: string }[];
}

export const VirtualizedGrid = ({
    containerRef,
    data,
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
    }, []);

    // Handle resize events
    const handleResize = useCallback(() => {
        if (containerRef.current) {
            setContainerSize({
                width: containerRef.current.clientWidth,
                height: containerRef.current.clientHeight,
            });
        }
    }, []);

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
            const clampedCol = Math.max(0, Math.min(col, SPREADSHEET_COLS - 1));
            const clampedRow = Math.max(0, Math.min(row, SPREADSHEET_ROWS - 1));

            return { row: clampedRow, col: clampedCol };
        },
        [scrollPosition],
    );

    // Handle mouse down (start selection)
    const handleMouseDown = useCallback(
        (e: React.MouseEvent) => {
            const cell = getCellFromMousePosition(e.clientX, e.clientY);
            if (cell) {
                setSelection(
                    { ri: cell.row, ci: cell.col },
                    { ri: cell.row, ci: cell.col },
                    true,
                );
            }
        },
        [getCellFromMousePosition, setSelection],
    );

    // Handle mouse move (update selection while dragging)
    const handleMouseMove = useCallback(
        (e: React.MouseEvent) => {
            if (isSelecting && startCell) {
                const cell = getCellFromMousePosition(e.clientX, e.clientY);
                if (cell) {
                    setSelection(
                        startCell,
                        { ri: cell.row, ci: cell.col },
                        true,
                    );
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
    }, [handleScroll, handleResize]);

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

    // Generate cell divs only for cells with content
    const visibleCellDivs = [];

    for (const cell of data) {
        visibleCellDivs.push(
            <GridCell
                key={`${cell.ri},${cell.ci}`}
                ri={cell.ri}
                ci={cell.ci}
                text={cell.value}
            />,
        );
    }

    return (
        <div
            ref={containerRef}
            className="relative h-full w-full overflow-auto"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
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
