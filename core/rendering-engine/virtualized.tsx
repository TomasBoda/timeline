"use client";

import { List } from "@/components/list.component";
import { Canvas, SpreadsheetCanvas } from "@/core/rendering-engine/canvas";
import { CellData } from "@/hooks/engine/useCellData";
import { useContainerRef } from "@/hooks/general/useContainerRef";
import { ReactNode, UIEvent, useState } from "react";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
    CONTAINER_HEIGHT,
    CONTAINER_WIDTH,
} from "./constants";
import { useCanvases } from "./hooks/useCanvases";
import { useCells } from "./hooks/useCells";
import { useContainerSize } from "./hooks/useContainerSize";
import { Indicators } from "./indicators";
import {
    OnMouseDown,
    OnMouseMove,
    OnMouseUp,
    RenderCell,
    Scroll,
} from "./types";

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
    renderCell: RenderCell;
}

/**
 * Component that renders spreadsheet cells onto the virtualized spreadsheet
 * @param cells cells to render
 */
const Cells = ({ cells, renderCell }: CellsProps) => (
    <List items={cells} render={renderCell} />
);

const gridContainerStyle = {
    gridTemplateColumns: `${CELL_WIDTH / 3}px ${CONTAINER_WIDTH}px`,
    gridTemplateRows: `${CELL_HEIGHT}px ${CONTAINER_HEIGHT}px`,
    width: CONTAINER_WIDTH + CELL_WIDTH / 3,
    height: CONTAINER_HEIGHT + CELL_HEIGHT,
};

const spreadsheetContainerStyle = {
    width: CONTAINER_WIDTH,
    height: CONTAINER_HEIGHT,
};

interface VirtualizedSpreadsheetProps {
    children?: ReactNode;
    data: CellData[];
    renderCell: RenderCell;
    onScroll?: (scroll: Scroll) => void;
    onMouseDown?: OnMouseDown;
    onMouseMove?: OnMouseMove;
    onMouseUp?: OnMouseUp;
}

/**
 * Component that virtualizes the rendering of the spreadsheet grid and cells
 * in order to achieve smooth performance even with numerous rows and columns.
 */
export const VirtualizedSpreadsheet = ({
    children,
    data,
    renderCell,
    onScroll,
    onMouseDown,
    onMouseMove,
    onMouseUp,
}: VirtualizedSpreadsheetProps) => {
    const { spreadsheetRef } = useContainerRef();
    const { size } = useContainerSize();

    const [scroll, setScroll] = useState<Scroll>({ x: 0, y: 0 });

    const { canvases } = useCanvases({ scroll, size });
    const { cells } = useCells({ scroll, size, data });

    const onSpreadsheetScroll = (event: UIEvent<HTMLDivElement>) => {
        const { scrollTop, scrollLeft } = event.currentTarget;
        const scroll = { x: scrollLeft, y: scrollTop } satisfies Scroll;
        setScroll(scroll);
        onScroll?.(scroll);
    };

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
                    <Cells cells={cells} renderCell={renderCell} />
                    <Canvases canvases={canvases} />
                    {children}
                </div>
            </div>
        </div>
    );
};
