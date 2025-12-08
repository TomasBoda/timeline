"use client";

import { CellData } from "@/hooks/useCellData";
import { useContainerRef } from "@/hooks/useContainerRef";
import {
    Canvas,
    SpreadsheetCanvas,
} from "@/screens/spreadsheet/engine/spreadsheet.canvas";
import {
    ComponentProps,
    UIEvent,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";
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
    VISIBLE_RANGE_BUFFER,
} from "../spreadsheet.constants";
import { SpreadsheetUtils } from "../spreadsheet.utils";
import { SpreadsheetCell } from "./spreadsheet.cell";
import { List } from "@/components/list.component";

interface VirtualizedSpreadsheetProps {
    data: CellData[];
    onScroll?: (scrollTop: number, scrollLeft: number) => void;
    onMouseDown?: ComponentProps<"div">["onMouseDown"];
    onMouseMove?: ComponentProps<"div">["onMouseMove"];
    onMouseUp?: ComponentProps<"div">["onMouseUp"];
    children?: ComponentProps<"div">["children"];
}

export const VirtualizedSpreadsheet = ({
    data,
    onScroll: onSpreadsheetScroll,
    onMouseDown,
    onMouseMove,
    onMouseUp,
    children,
}: VirtualizedSpreadsheetProps) => {
    const { spreadsheetRef } = useContainerRef();

    const [scrollTop, setScrollTop] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

    const updateContainerSize = useCallback(() => {
        const container = spreadsheetRef.current;
        if (!container) return;

        const width = container.clientWidth;
        const height = container.clientHeight;

        setContainerSize({ width, height });
    }, [spreadsheetRef]);

    useEffect(() => {
        updateContainerSize();
        window.addEventListener("resize", updateContainerSize);
        return () => window.removeEventListener("resize", updateContainerSize);
    }, [updateContainerSize]);

    const onScroll = (event: UIEvent<HTMLDivElement>) => {
        const { scrollTop, scrollLeft } = event.currentTarget;

        setScrollTop(scrollTop);
        setScrollLeft(scrollLeft);

        onSpreadsheetScroll?.(scrollTop, scrollLeft);
    };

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

    const canvasElements = useMemo(
        () => (
            <List
                items={visibleCanvases}
                render={(canvas) => (
                    <SpreadsheetCanvas key={canvas.index} {...canvas} />
                )}
            />
        ),
        [visibleCanvases],
    );

    const visibleRange = useMemo(() => {
        const rowStart = Math.max(
            Math.floor(scrollTop / CELL_HEIGHT) - VISIBLE_RANGE_BUFFER,
            0,
        );
        const rowEnd = Math.min(
            Math.ceil((scrollTop + containerSize.height) / CELL_HEIGHT) +
                VISIBLE_RANGE_BUFFER,
            ROWS,
        );
        const colStart = Math.max(
            Math.floor(scrollLeft / CELL_WIDTH) - VISIBLE_RANGE_BUFFER,
            0,
        );
        const colEnd = Math.min(
            Math.ceil((scrollLeft + containerSize.width) / CELL_WIDTH) +
                VISIBLE_RANGE_BUFFER,
            COLS,
        );

        return { rowStart, rowEnd, colStart, colEnd };
    }, [containerSize, scrollTop, scrollLeft]);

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

    const cellElements = useMemo(
        () => (
            <List
                items={visibleCells}
                render={(cell) => {
                    const { ri, ci } = cell;
                    const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
                    return <SpreadsheetCell key={cellId} {...cell} />;
                }}
            />
        ),
        [visibleCells],
    );

    return (
        <div
            ref={spreadsheetRef}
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
                {children}
            </div>
        </div>
    );
};
