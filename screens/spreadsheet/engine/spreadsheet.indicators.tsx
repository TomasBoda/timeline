import { List } from "@/components/list.component";
import React from "react";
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
import { SpreadsheetUtils } from "../spreadsheet.utils";

/**
 * Component that renders the top-left empty cell indicator
 */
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

/**
 * Component that renders the left column of row indicators (1, 2, 3, ...)
 */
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

/**
 * Component that renders the top row of column indicators (A, B, C, ...)
 */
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

interface IndicatorsProps {
    leftIndicatorRef: React.RefObject<HTMLDivElement | null>;
    topIndicatorRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Component that renders all row/column indicators
 */
export const Indicators = ({
    leftIndicatorRef,
    topIndicatorRef,
}: IndicatorsProps) => (
    <>
        <EmptyIndicatorCell />
        <RowIndicatorCells ref={leftIndicatorRef} />
        <ColIndicatorCells ref={topIndicatorRef} />
    </>
);
