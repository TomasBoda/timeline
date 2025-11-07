"use client";

import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import {
    MouseEvent,
    UIEvent,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { useSelection } from "../../../hooks/useSelection";
import {
    Canvas,
    SpreadsheetCanvas,
} from "@/screens/spreadsheet/engine/spreadsheet.canvas";
import {
    CANVAS_COLS,
    CANVAS_ROWS,
    CELL_HEIGHT,
    CELL_WIDTH,
    COLS,
    CONTAINER_HEIGHT,
    CONTAINER_WIDTH,
    ROWS,
} from "../spreadsheet.constants";
import { CellData } from "../spreadsheet.component";
import { SpreadsheetCell } from "./spreadsheet.cell";
import { useReference } from "@/hooks/useReference";

interface VirtualizedSpreadsheetProps {
    data: CellData[];
    onClick?: (cellId: CellId) => void;
    onSpreadsheetScroll?: (scrollTop: number, scrollLeft: number) => void;
}

export const VirtualizedSpreadsheet = ({
    data,
    onClick,
    onSpreadsheetScroll,
}: VirtualizedSpreadsheetProps) => {
    const containerRef = useRef<HTMLDivElement>(null);

    const selection = useSelection();
    const reference = useReference();

    const [scrollTop, setScrollTop] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

    const updateContainerSize = useCallback(() => {
        const container = containerRef.current;

        if (!container) return;

        setContainerSize({
            width: container.clientWidth,
            height: container.clientHeight,
        });
    }, []);

    useEffect(() => {
        updateContainerSize();
        window.addEventListener("resize", updateContainerSize);
        return () => window.removeEventListener("resize", updateContainerSize);
    }, [updateContainerSize]);

    const visibleRange = useMemo(() => {
        const rowStart = Math.floor(scrollTop / CELL_HEIGHT);
        const rowEnd = Math.ceil(
            (scrollTop + containerSize.height) / CELL_HEIGHT,
        );
        const colStart = Math.floor(scrollLeft / CELL_WIDTH);
        const colEnd = Math.ceil(
            (scrollLeft + containerSize.width) / CELL_WIDTH,
        );

        return { rowStart, rowEnd, colStart, colEnd };
    }, [containerSize, scrollTop, scrollLeft]);

    const onScroll = (event: UIEvent<HTMLDivElement>) => {
        const scrollTop = event.currentTarget.scrollTop;
        const scrollLeft = event.currentTarget.scrollLeft;

        setScrollTop(scrollTop);
        setScrollLeft(scrollLeft);

        onSpreadsheetScroll?.(scrollTop, scrollLeft);
    };

    const getCellIdFromMousePosition = useCallback(
        (xMouse: number, yMouse: number) => {
            const container = containerRef.current;
            if (!container) return undefined;

            const rect = container.getBoundingClientRect();

            const x = xMouse - rect.left + scrollLeft;
            const y = yMouse - rect.top + scrollTop;

            const ri = Math.floor(y / CELL_HEIGHT);
            const ci = Math.floor(x / CELL_WIDTH);

            return SpreadsheetUtils.cellCoordsToId({ ri, ci });
        },
        [containerRef, scrollTop, scrollLeft],
    );

    const onMouseDown = (event: MouseEvent<HTMLDivElement>) => {
        const cellId = getCellIdFromMousePosition(event.clientX, event.clientY);

        if (!cellId) return;

        selection.setIsSelecting(true);
        selection.select({ start: cellId, end: cellId });

        onClick?.(cellId);
    };

    const onMouseMove = (event: MouseEvent<HTMLDivElement>) => {
        if (!selection.isSelecting || !selection.selection?.start) return;

        const cellId = getCellIdFromMousePosition(event.clientX, event.clientY);

        if (!cellId) return;

        selection.select({ start: selection.selection.start, end: cellId });
    };

    const onMouseUp = () => {
        selection.setIsSelecting(false);
    };

    const canvases: Canvas[] = useMemo(() => {
        const canvases: Canvas[] = [];

        const maxCols = Math.ceil(COLS / CANVAS_COLS);
        const maxRows = Math.ceil(ROWS / CANVAS_ROWS);

        for (let row = 0; row < maxRows; row++) {
            for (let col = 0; col < maxCols; col++) {
                const left = col * CANVAS_COLS * CELL_WIDTH;
                const top = row * CANVAS_ROWS * CELL_HEIGHT;

                const remainingRows = ROWS - row * CANVAS_ROWS;
                const remainingCols = COLS - col * CANVAS_COLS;

                const width = Math.min(CANVAS_COLS, remainingCols) * CELL_WIDTH;
                const height =
                    Math.min(CANVAS_ROWS, remainingRows) * CELL_HEIGHT;

                const index = row * maxCols + col;

                canvases.push({ top, left, width, height, index, row, col });
            }
        }

        return canvases;
    }, []);

    const visibleCanvases: Canvas[] = useMemo(() => {
        if (containerSize.width === 0 || containerSize.height === 0) return [];

        const startCol = Math.floor(scrollLeft / (CANVAS_COLS * CELL_WIDTH));
        const startRow = Math.floor(scrollTop / (CANVAS_ROWS * CELL_HEIGHT));

        const HORIZONTAL_CANVASES = Math.ceil(
            containerSize.width / (CANVAS_COLS * CELL_WIDTH),
        );
        const VERTICAL_CANVASES = Math.ceil(
            containerSize.height / (CANVAS_ROWS * CELL_HEIGHT),
        );

        const maxCols = Math.ceil(COLS / CANVAS_COLS);
        const maxRows = Math.ceil(ROWS / CANVAS_ROWS);

        const visibleCanvases: Canvas[] = [];

        for (let i = 0; i <= HORIZONTAL_CANVASES; i++) {
            for (let j = 0; j <= VERTICAL_CANVASES; j++) {
                const col = startCol + i;
                const row = startRow + j;

                if (col >= 0 && col < maxCols && row >= 0 && row < maxRows) {
                    const index = row * maxCols + col;
                    const canvas = canvases[index];

                    if (canvas) {
                        visibleCanvases.push(canvas);
                    }
                }
            }
        }

        return visibleCanvases;
    }, [canvases, scrollTop, scrollLeft, containerSize]);

    const canvasElements = useMemo(() => {
        return visibleCanvases.map((canvas) => (
            <SpreadsheetCanvas key={canvas.index} {...canvas} />
        ));
    }, [visibleCanvases]);

    const visibleCells = useMemo(() => {
        const { rowStart, rowEnd, colStart, colEnd } = visibleRange;

        return data.filter((cell) => {
            return (
                cell.ri >= rowStart &&
                cell.ri < rowEnd &&
                cell.ci >= colStart &&
                cell.ci < colEnd
            );
        });
    }, [data, visibleRange]);

    const cellElements = useMemo(() => {
        return visibleCells.map((cell) => (
            <SpreadsheetCell key={`${cell.ri},${cell.ci}`} {...cell} />
        ));
    }, [visibleCells]);

    return (
        <div
            ref={containerRef}
            onScroll={onScroll}
            className="h-full w-full overflow-scroll"
            style={{ overscrollBehavior: "none" }}
        >
            <div
                className="relative"
                onMouseDown={onMouseDown}
                onMouseMove={onMouseMove}
                onMouseUp={onMouseUp}
                style={{ width: CONTAINER_WIDTH, height: CONTAINER_HEIGHT }}
            >
                {canvasElements}
                {cellElements}
                <selection.Selection />
                <reference.Reference />
            </div>
        </div>
    );
};
