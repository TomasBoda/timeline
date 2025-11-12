"use client";

import { useReference } from "@/hooks/useReference";
import {
    Canvas,
    SpreadsheetCanvas,
} from "@/screens/spreadsheet/engine/spreadsheet.canvas";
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
import { CellData } from "../spreadsheet.component";
import {
    CANVAS_COLS,
    CANVAS_HEIGHT,
    CANVAS_ROWS,
    CANVAS_WIDTH,
    CELL_HEIGHT,
    CELL_WIDTH,
    COLS,
    CONTAINER_HEIGHT,
    CONTAINER_WIDTH,
    RENDER_BUFFER,
    ROWS,
} from "../spreadsheet.constants";
import { SpreadsheetCell } from "./spreadsheet.cell";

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
        [scrollTop, scrollLeft],
    );

    const onMouseDown = useCallback(
        (event: MouseEvent<HTMLDivElement>) => {
            const cellId = getCellIdFromMousePosition(
                event.clientX,
                event.clientY,
            );

            if (!cellId) return;

            selection.setIsSelecting(true);
            selection.select({ start: cellId, end: cellId });

            onClick?.(cellId);
        },
        [selection, onClick, getCellIdFromMousePosition],
    );

    const onMouseMove = useCallback(
        (event: MouseEvent<HTMLDivElement>) => {
            if (!selection.isSelecting || !selection.selection?.start) return;

            const cellId = getCellIdFromMousePosition(
                event.clientX,
                event.clientY,
            );

            if (!cellId) return;

            selection.select({ start: selection.selection.start, end: cellId });
        },
        [selection, getCellIdFromMousePosition],
    );

    const onMouseUp = useCallback(() => {
        selection.setIsSelecting(false);
    }, [selection]);

    const visibleCanvases: Canvas[] = useMemo(() => {
        if (containerSize.width === 0 || containerSize.height === 0) return [];

        const HORIZONTAL_CANVAS_COUNT = Math.ceil(COLS / CANVAS_COLS);
        const VERTICAL_CANVAS_COUNT = Math.ceil(ROWS / CANVAS_ROWS);

        const firstCanvasXIndex = Math.max(
            Math.floor(scrollLeft / CANVAS_WIDTH) - RENDER_BUFFER,
            0,
        );
        const firstCanvasYIndex = Math.max(
            Math.floor(scrollTop / CANVAS_HEIGHT) - RENDER_BUFFER,
            0,
        );

        const lastCanvasXIndex = Math.min(
            Math.floor((scrollLeft + containerSize.width) / CANVAS_WIDTH) +
                RENDER_BUFFER,
            HORIZONTAL_CANVAS_COUNT - 1,
        );
        const lastCanvasYIndex = Math.min(
            Math.floor((scrollTop + containerSize.height) / CANVAS_HEIGHT) +
                RENDER_BUFFER,
            VERTICAL_CANVAS_COUNT - 1,
        );

        const viewportCanvases: Canvas[] = [];

        for (let i = firstCanvasXIndex; i <= lastCanvasXIndex; i++) {
            for (let j = firstCanvasYIndex; j <= lastCanvasYIndex; j++) {
                const canvas: Canvas = {
                    row: j,
                    col: i,
                    index: j * HORIZONTAL_CANVAS_COUNT + i,
                    top: j * CANVAS_HEIGHT,
                    left: i * CANVAS_WIDTH,
                    width: CANVAS_WIDTH,
                    height: CANVAS_HEIGHT,
                };

                viewportCanvases.push(canvas);
            }
        }

        return viewportCanvases;
    }, [containerSize, scrollTop, scrollLeft]);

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
