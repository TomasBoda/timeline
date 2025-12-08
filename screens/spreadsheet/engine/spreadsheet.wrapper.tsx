"use client";

import { List } from "@/components/list.component";
import { useCellData } from "@/hooks/useCellData";
import { useContainerRef } from "@/hooks/useContainerRef";
import { useFormula } from "@/hooks/useFormula";
import { useMetaKey } from "@/hooks/useMetaKey";
import { useReference } from "@/hooks/useReference";
import { useSelection } from "@/hooks/useSelection";
import { VirtualizedSpreadsheet } from "@/screens/spreadsheet/engine/spreadsheet.virtualized";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import React, {
    KeyboardEvent,
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
    COL_INDICATOR_CELLS,
    COLS,
    CONTAINER_HEIGHT,
    CONTAINER_WIDTH,
    ROW_INDICATOR_CELLS,
    ROWS,
} from "../spreadsheet.constants";

const EmptyIndicatorCell = React.memo(() => {
    return (
        <div
            className="bg-muted absolute top-0 left-0 z-10 border-r border-b"
            style={{ width: CELL_WIDTH / 3, height: CELL_HEIGHT }}
        />
    );
});

EmptyIndicatorCell.displayName = "EmptyIndicatorCell";

interface RowIndicatorCellsProps {
    ref: React.RefObject<HTMLDivElement | null>;
}

const RowIndicatorCells = React.memo(({ ref }: RowIndicatorCellsProps) => {
    return (
        <div
            ref={ref}
            className="absolute h-full overflow-hidden"
            style={{
                left: 0,
                top: 0,
                width: CELL_WIDTH / 3,
            }}
        >
            <div
                style={{
                    width: CELL_WIDTH / 3,
                    height: CONTAINER_HEIGHT + CELL_HEIGHT,
                }}
            >
                <List
                    items={ROW_INDICATOR_CELLS}
                    render={(index) => (
                        <div
                            key={index}
                            className="bg-sidebar text-primary/80 flex flex-col items-center justify-center border-r border-b text-xs select-none"
                            style={{
                                width: CELL_WIDTH / 3,
                                height: CELL_HEIGHT,
                                borderBottom:
                                    index === ROWS ? "none" : undefined,
                            }}
                        >
                            {index}
                        </div>
                    )}
                />
            </div>
        </div>
    );
});

RowIndicatorCells.displayName = "RowIndicatorCells";

interface ColIndicatorCellsProps {
    ref: React.RefObject<HTMLDivElement | null>;
}

const ColIndicatorCells = React.memo(({ ref }: ColIndicatorCellsProps) => {
    return (
        <div
            ref={ref}
            className="absolute w-full overflow-hidden"
            style={{
                left: 0,
                top: 0,
                height: CELL_HEIGHT,
            }}
        >
            <div
                className="flex flex-row"
                style={{
                    width: CONTAINER_WIDTH + CELL_WIDTH / 3 + 0.5,
                    height: CELL_HEIGHT,
                }}
            >
                <List
                    items={COL_INDICATOR_CELLS}
                    render={(index) => (
                        <div
                            key={index}
                            className="bg-sidebar text-primary/80 flex flex-col items-center justify-center border-r border-b text-xs select-none"
                            style={{
                                width:
                                    index === 0
                                        ? CELL_WIDTH / 3 + 0.5
                                        : CELL_WIDTH,
                                height: CELL_HEIGHT,
                                borderRight:
                                    index === COLS ? "none" : undefined,
                            }}
                        >
                            {SpreadsheetUtils.colIndexToText(index - 1)}
                        </div>
                    )}
                />
            </div>
        </div>
    );
});

ColIndicatorCells.displayName = "ColIndicatorCells";

interface SpreadsheetWrapperProps {
    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
    onClick: (cellId: CellId) => void;
    onReferenceClick: (cellId: CellId) => void;
    onDragRelease: () => void;
}

export const SpreadsheetWrapper = ({
    onKeyDown,
    onClick,
    onReferenceClick,
    onDragRelease,
}: SpreadsheetWrapperProps) => {
    const selection = useSelection();
    const reference = useReference();
    const formula = useFormula();

    const data = useCellData();
    const { containerRef, spreadsheetRef } = useContainerRef();
    const { isMetaKeyDown } = useMetaKey();

    const isReferencing = isMetaKeyDown && formula.isFocused;

    const leftIndicatorRef = useRef<HTMLDivElement>(null);
    const topIndicatorRef = useRef<HTMLDivElement>(null);

    const [scrollTop, setScrollTop] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    // update row/col indicators on grid scroll
    useEffect(() => {
        if (!leftIndicatorRef.current || !topIndicatorRef.current) return;

        leftIndicatorRef.current.scrollTop = scrollTop;
        topIndicatorRef.current.scrollLeft = scrollLeft;
    }, [scrollTop, scrollLeft]);

    const onScroll = (scrollTop: number, scrollLeft: number) => {
        setScrollTop(scrollTop);
        setScrollLeft(scrollLeft);
    };

    const getCellIdFromMousePosition = useCallback(
        (xMouse: number, yMouse: number) => {
            const container = spreadsheetRef.current;
            if (!container) return undefined;

            const rect = container.getBoundingClientRect();

            const x = xMouse - rect.left + scrollLeft;
            const y = yMouse - rect.top + scrollTop;

            const ri = Math.floor(y / CELL_HEIGHT);
            const ci = Math.floor(x / CELL_WIDTH);

            return SpreadsheetUtils.cellCoordsToId({ ri, ci });
        },
        [scrollTop, scrollLeft, spreadsheetRef],
    );

    const onMouseDown = useCallback(
        (event: React.MouseEvent<HTMLDivElement>) => {
            const cellId = getCellIdFromMousePosition(
                event.clientX,
                event.clientY,
            );

            if (!cellId) return;

            if (isReferencing) {
                return onReferenceClick(cellId);
            }

            selection.setIsSelecting(true);
            selection.select({ start: cellId, end: cellId });

            onClick?.(cellId);
        },
        [
            selection,
            onClick,
            onReferenceClick,
            getCellIdFromMousePosition,
            isReferencing,
        ],
    );

    const onMouseMove = useCallback(
        (event: React.MouseEvent<HTMLDivElement>) => {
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

        if (selection.drag) {
            onDragRelease();
        }

        selection.setDrag(false);
    }, [selection, onDragRelease]);

    return (
        <div
            className="relative h-full w-full overflow-hidden outline-none focus:outline-none"
            style={{ paddingLeft: CELL_WIDTH / 3, paddingTop: CELL_HEIGHT }}
            onKeyDown={onKeyDown}
            tabIndex={-1}
            ref={containerRef}
        >
            <EmptyIndicatorCell />
            <RowIndicatorCells ref={leftIndicatorRef} />
            <ColIndicatorCells ref={topIndicatorRef} />

            <VirtualizedSpreadsheet
                data={data}
                onMouseDown={onMouseDown}
                onMouseMove={onMouseMove}
                onMouseUp={onMouseUp}
                onScroll={onScroll}
            >
                <selection.Selection />
                <reference.Reference />
            </VirtualizedSpreadsheet>
        </div>
    );
};
