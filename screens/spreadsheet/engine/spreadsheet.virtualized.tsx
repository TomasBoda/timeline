"use client";

import { List } from "@/components/list.component";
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
    CANVAS_BUFFER,
    CANVAS_HEIGHT,
    CANVAS_WIDTH,
    CELL_BUFFER,
    CELL_HEIGHT,
    CELL_WIDTH,
    COLS,
    CONTAINER_HEIGHT,
    CONTAINER_WIDTH,
    HORIZONTAL_CANVAS_COUNT,
    ROWS,
    VERTICAL_CANVAS_COUNT,
} from "../spreadsheet.constants";
import { SpreadsheetUtils } from "../spreadsheet.utils";
import { SpreadsheetCell } from "./spreadsheet.cell";
import { Indicators } from "./spreadsheet.indicators";

/** Type representing horizontal and vertical scroll position inside the spreadsheet container */
export interface Scroll {
    x: number;
    y: number;
}

/**
 * Hook that calculates the current width and height of the spreadsheet container in pixels
 * @returns current width and height of the spreadsheet container in pixels
 */
const useContainerSize = () => {
    const { spreadsheetRef } = useContainerRef();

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

    return containerSize;
};

interface UseCanvasesProps {
    scroll: Scroll;
}

/**
 * Calculates canvases that should be rendered onto the virtualized spreadsheet based on scroll position
 * @param scroll horizontal and vertical scroll position inside the spreadsheet container
 * @returns canvases that should be rendered onto the virtualized spreadsheet
 */
const useCanvases = ({ scroll }: UseCanvasesProps) => {
    const size = useContainerSize();

    const indexes = useMemo(() => {
        // if the container is not yet mounted, no canvases are rendered
        if (size.width === 0 || size.height === 0) return undefined;

        // index of the first column canvas inside the viewport
        const firstCanvasColIndex = Math.max(
            Math.floor(scroll.x / CANVAS_WIDTH) - CANVAS_BUFFER,
            0,
        );
        // index of the last column canvas inside the viewport
        const lastCanvasColIndex = Math.min(
            Math.floor((scroll.x + size.width) / CANVAS_WIDTH) + CANVAS_BUFFER,
            HORIZONTAL_CANVAS_COUNT - 1,
        );
        // index of the first row canvas inside the viewport
        const firstCanvasRowIndex = Math.max(
            Math.floor(scroll.y / CANVAS_HEIGHT) - CANVAS_BUFFER,
            0,
        );
        // index of the last row canvas inside the viewport
        const lastCanvasRowIndex = Math.min(
            Math.floor((scroll.y + size.height) / CANVAS_HEIGHT) +
                CANVAS_BUFFER,
            VERTICAL_CANVAS_COUNT - 1,
        );

        return {
            firstCanvasColIndex,
            lastCanvasColIndex,
            firstCanvasRowIndex,
            lastCanvasRowIndex,
        };
    }, [size.width, size.height, scroll.x, scroll.y]);

    // returns canvases that should be rendered onto the virtualized spreadsheet
    // takes into consideration a buffer for smoother rendering
    const canvases = useMemo(() => {
        if (!indexes) return [];

        const {
            firstCanvasColIndex,
            lastCanvasColIndex,
            firstCanvasRowIndex,
            lastCanvasRowIndex,
        } = indexes;

        const canvasesInViewport: Canvas[] = [];

        // iterate over all canvases (indexes) in the viewport and generate their metadata
        for (let i = firstCanvasColIndex; i <= lastCanvasColIndex; i++) {
            for (let j = firstCanvasRowIndex; j <= lastCanvasRowIndex; j++) {
                const canvas: Canvas = {
                    row: j,
                    col: i,
                    index: j * HORIZONTAL_CANVAS_COUNT + i,
                    top: j * CANVAS_HEIGHT,
                    left: i * CANVAS_WIDTH,
                    width: CANVAS_WIDTH,
                    height: CANVAS_HEIGHT,
                };

                canvasesInViewport.push(canvas);
            }
        }

        return canvasesInViewport;
    }, [indexes]);

    return { canvases };
};

interface UseCellsProps {
    scroll: Scroll;
    data: CellData[];
}

/**
 * Hook that calculates cells that should be rendered onto the virtualized spreadsheet based on scroll position
 * @param scroll horizontal and vertical scroll position inside the spreadsheet container
 * @param data cell data
 * @returns cells that should be rendered onto the virtualized spreadsheet
 */
const useCells = ({ scroll, data }: UseCellsProps) => {
    const size = useContainerSize();

    // calculates the start and end indexes of rows and columns that are visible in the viewport
    // takes into consideration a buffer of cells to render before and after the visible range
    const visibleRange = useMemo(() => {
        // index of the first row inside the viewport
        const rowStart = Math.max(
            Math.floor(scroll.y / CELL_HEIGHT) - CELL_BUFFER,
            0,
        );
        // index of the last row inside the viewport
        const rowEnd = Math.min(
            Math.ceil((scroll.y + size.height) / CELL_HEIGHT) + CELL_BUFFER,
            ROWS,
        );
        // index of the first column inside the viewport
        const colStart = Math.max(
            Math.floor(scroll.x / CELL_WIDTH) - CELL_BUFFER,
            0,
        );
        // index of the last column inside the viewport
        const colEnd = Math.min(
            Math.ceil((scroll.x + size.width) / CELL_WIDTH) + CELL_BUFFER,
            COLS,
        );

        return { rowStart, rowEnd, colStart, colEnd };
    }, [size.width, size.height, scroll.x, scroll.y]);

    const cells = useMemo(() => {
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

    return { cells };
};

interface CanvasesProps {
    canvases: Canvas[];
}

/**
 * Component that renders spreadsheet canvases onto the virtualized spreadsheet
 * @param canvases canvases to render
 */
const Canvases = ({ canvases }: CanvasesProps) => (
    <List
        items={canvases}
        render={(canvas) => (
            <SpreadsheetCanvas key={canvas.index} {...canvas} />
        )}
    />
);

interface CellsProps {
    cells: CellData[];
}

/**
 * Component that renders spreadsheet cells onto the virtualized spreadsheet
 * @param cells cells to render
 */
const Cells = ({ cells }: CellsProps) => (
    <List
        items={cells}
        render={(cell) => {
            const { ri, ci } = cell;
            const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
            return <SpreadsheetCell key={cellId} {...cell} />;
        }}
    />
);

interface VirtualizedSpreadsheetProps {
    data: CellData[];
    onScroll?: (scroll: Scroll) => void;
    onMouseDown?: ComponentProps<"div">["onMouseUp"];
    onMouseMove?: ComponentProps<"div">["onMouseMove"];
    onMouseUp?: ComponentProps<"div">["onMouseUp"];
    children?: ComponentProps<"div">["children"];
}

/**
 * Component that virtualizes the rendering of the spreadsheet grid and cells
 * in order to achieve smooth performance even with numerous rows and columns.
 */
export const VirtualizedSpreadsheet = ({
    data,
    children,
    onScroll,
    onMouseDown,
    onMouseMove,
    onMouseUp,
}: VirtualizedSpreadsheetProps) => {
    const { spreadsheetRef } = useContainerRef();

    const [scroll, setScroll] = useState<Scroll>({ x: 0, y: 0 });

    const { canvases } = useCanvases({ scroll });
    const { cells } = useCells({ scroll, data });

    const onSpreadsheetScroll = (event: UIEvent<HTMLDivElement>) => {
        const { scrollTop, scrollLeft } = event.currentTarget;
        const scroll: Scroll = { x: scrollLeft, y: scrollTop };
        setScroll(scroll);
        onScroll?.(scroll);
    };

    const gridContainerStyle = useMemo(
        () => ({
            gridTemplateColumns: `${CELL_WIDTH / 3}px ${CONTAINER_WIDTH}px`,
            gridTemplateRows: `${CELL_HEIGHT}px ${CONTAINER_HEIGHT}px`,
            width: CONTAINER_WIDTH + CELL_WIDTH / 3,
            height: CONTAINER_HEIGHT + CELL_HEIGHT,
        }),
        [],
    );

    const spreadsheetContainerStyle = useMemo(
        () => ({
            width: CONTAINER_WIDTH,
            height: CONTAINER_HEIGHT,
        }),
        [],
    );

    return (
        <div
            ref={spreadsheetRef}
            onScroll={onSpreadsheetScroll}
            className="h-full w-full overflow-scroll"
            style={{ overscrollBehavior: "none" }}
        >
            <div
                className="relative grid"
                onMouseDown={onMouseDown}
                onMouseMove={onMouseMove}
                onMouseUp={onMouseUp}
                style={gridContainerStyle}
            >
                <Indicators />

                <div
                    className="relative col-2 row-2"
                    style={spreadsheetContainerStyle}
                >
                    <Cells cells={cells} />
                    <Canvases canvases={canvases} />
                    {children}
                </div>
            </div>
        </div>
    );
};
