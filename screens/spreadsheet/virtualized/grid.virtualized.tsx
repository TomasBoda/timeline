"use client";

import { useSelection } from "@/hooks/useSelection";
import {
    RefObject,
    useCallback,
    useEffect,
    useMemo,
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
import { GridCell } from "./grid.cell";
import { GridSelection } from "./grid.selection";
import { CellData } from "../spreadsheet.component";
import { CellCoords } from "../spreadsheet.model";
import { SpreadsheetUtils } from "../spreadsheet.utils";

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
    const rowIndicatorRef = useRef<HTMLDivElement>(null);
    const columnIndicatorRef = useRef<HTMLDivElement>(null);

    const { startCell, endCell, isSelecting, setSelection } = useSelection();

    const isRowInSelection = useCallback(
        (rowIndex: number) => {
            if (!startCell || !endCell) return false;
            const minRow = Math.min(startCell.ri, endCell.ri);
            const maxRow = Math.max(startCell.ri, endCell.ri);
            return rowIndex >= minRow && rowIndex <= maxRow;
        },
        [startCell, endCell],
    );

    const isColumnInSelection = useCallback(
        (colIndex: number) => {
            if (!startCell || !endCell) return false;
            const minCol = Math.min(startCell.ci, endCell.ci);
            const maxCol = Math.max(startCell.ci, endCell.ci);
            return colIndex >= minCol && colIndex <= maxCol;
        },
        [startCell, endCell],
    );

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

    const handleScroll = useCallback(() => {
        if (containerRef.current) {
            const scrollTop = containerRef.current.scrollTop;
            const scrollLeft = containerRef.current.scrollLeft;

            setScrollPosition({
                x: scrollLeft,
                y: scrollTop,
            });

            if (rowIndicatorRef.current) {
                rowIndicatorRef.current.scrollTop = scrollTop;
            }

            if (columnIndicatorRef.current) {
                columnIndicatorRef.current.scrollLeft = scrollLeft;
            }
        }
    }, [containerRef]);

    const handleResize = useCallback(() => {
        if (containerRef.current) {
            setContainerSize({
                width: containerRef.current.clientWidth,
                height: containerRef.current.clientHeight,
            });
        }
    }, [containerRef]);

    const getCellFromMousePosition = useCallback(
        (clientX: number, clientY: number) => {
            if (!containerRef.current) return null;

            const rect = containerRef.current.getBoundingClientRect();
            const x = clientX - rect.left + scrollPosition.x;
            const y = clientY - rect.top + scrollPosition.y;

            const col = Math.floor(x / CELL_WIDTH);
            const row = Math.floor(y / CELL_HEIGHT);

            const ci = Math.max(0, Math.min(col, SPREADSHEET_COLS - 1));
            const ri = Math.max(0, Math.min(row, SPREADSHEET_ROWS - 1));

            return { ri, ci };
        },
        [scrollPosition, containerRef],
    );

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
    const visibleSelectionCanvases = [];

    for (let row = startRow; row < endRow; row += CANVAS_ROWS) {
        for (let col = startCol; col < endCol; col += CANVAS_COLS) {
            const canvasEndRow = Math.min(row + CANVAS_ROWS, endRow);
            const canvasEndCol = Math.min(col + CANVAS_COLS, endCol);

            visibleCanvases.push(
                <GridCanvas
                    key={`canvas-${row}-${col}`}
                    startRow={row}
                    endRow={canvasEndRow}
                    startCol={col}
                    endCol={canvasEndCol}
                />,
            );

            visibleSelectionCanvases.push(
                <GridSelection
                    key={`selection-${row}-${col}`}
                    startRow={row}
                    endRow={canvasEndRow}
                    startCol={col}
                    endCol={canvasEndCol}
                />,
            );
        }
    }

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
        <div className="relative h-full w-full overflow-hidden">
            <div
                className="absolute top-0 left-0 z-20 overflow-hidden"
                style={{
                    width: CELL_WIDTH / 3,
                    height: CELL_HEIGHT,
                }}
            >
                <div
                    className="bg-sidebar border-r border-b"
                    style={{
                        width: CELL_WIDTH / 3,
                        height: CELL_HEIGHT,
                    }}
                />
            </div>

            <div
                ref={rowIndicatorRef}
                className="absolute left-0 z-10 overflow-hidden"
                style={{
                    width: CELL_WIDTH / 3,
                    top: CELL_HEIGHT,
                    height: `calc(100% - ${CELL_HEIGHT}px)`,
                }}
            >
                <div
                    style={{
                        width: CELL_WIDTH / 3,
                        height: `${SPREADSHEET_ROWS * CELL_HEIGHT}px`,
                    }}
                >
                    {Array.from({ length: SPREADSHEET_ROWS }, (_, index) => (
                        <div
                            key={index}
                            className={`flex cursor-default items-center justify-center border-r border-b font-mono text-xs select-none ${
                                isRowInSelection(index)
                                    ? "bg-[rgba(140,108,209,0.1)]"
                                    : "bg-sidebar"
                            }`}
                            style={{
                                width: CELL_WIDTH / 3,
                                height: CELL_HEIGHT,
                            }}
                        >
                            {index + 1}
                        </div>
                    ))}
                </div>
            </div>

            <div
                ref={columnIndicatorRef}
                className="absolute top-0 z-10 overflow-hidden"
                style={{
                    left: CELL_WIDTH / 3,
                    width: `calc(100% - ${CELL_WIDTH / 3}px)`,
                    height: CELL_HEIGHT,
                }}
            >
                <div
                    className="flex"
                    style={{
                        width: `${SPREADSHEET_COLS * CELL_WIDTH}px`,
                        height: CELL_HEIGHT,
                    }}
                >
                    {Array.from({ length: SPREADSHEET_COLS }, (_, index) => (
                        <div
                            key={index}
                            className={`flex cursor-default items-center justify-center border-r border-b font-mono text-xs select-none ${
                                isColumnInSelection(index)
                                    ? "bg-[rgba(140,108,209,0.1)]"
                                    : "bg-sidebar"
                            }`}
                            style={{
                                width: CELL_WIDTH,
                                height: CELL_HEIGHT,
                                flexShrink: 0,
                            }}
                        >
                            {SpreadsheetUtils.colIndexToText(index)}
                        </div>
                    ))}
                </div>
            </div>

            <div
                ref={containerRef}
                className="absolute overflow-auto select-none"
                style={{
                    left: CELL_WIDTH / 3,
                    top: CELL_HEIGHT,
                    width: `calc(100% - ${CELL_WIDTH / 3}px)`,
                    height: `calc(100% - ${CELL_HEIGHT}px)`,
                }}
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
                    {visibleCellDivs}
                    {visibleCanvases}
                    {visibleSelectionCanvases}
                </div>
            </div>
        </div>
    );
};
