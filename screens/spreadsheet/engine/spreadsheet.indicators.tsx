import { List } from "@/components/list.component";
import React from "react";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
    COL_INDICATOR_CELLS,
    COLS,
    CONTAINER_HEIGHT,
    ROW_INDICATOR_CELLS,
    ROWS,
} from "../spreadsheet.constants";
import { SpreadsheetUtils } from "../spreadsheet.utils";

/** Component that renders the top-left empty cell indicator */
const EmptyIndicatorCell = React.memo(() => (
    <div
        className="bg-muted sticky top-0 left-0 z-100 col-1 row-1 border-r border-b"
        style={{ width: CELL_WIDTH / 3, height: CELL_HEIGHT }}
    />
));

EmptyIndicatorCell.displayName = "EmptyIndicatorCell";

/** Component that renders the left column of row indicators (1, 2, 3, ...) */
const RowIndicatorCells = React.memo(() => (
    <div
        className="bg-sidebar sticky left-0 z-50 col-1 row-2 overflow-hidden"
        style={{ width: CELL_WIDTH / 3, height: CONTAINER_HEIGHT }}
    >
        <List
            items={ROW_INDICATOR_CELLS.slice(1)}
            render={(_, index) => (
                <div
                    key={index}
                    className="text-primary/80 bg-sidebar flex flex-col items-center justify-center border-r border-b text-xs select-none"
                    style={{
                        width: CELL_WIDTH / 3,
                        height: CELL_HEIGHT,
                        borderBottom: index === ROWS - 1 ? "none" : undefined,
                    }}
                >
                    {index + 1}
                </div>
            )}
        />
    </div>
));

RowIndicatorCells.displayName = "RowIndicatorCells";

/** Component that renders the top row of column indicators (A, B, C, ...) */
const ColIndicatorCells = React.memo(() => (
    <div
        className="bg-sidebar sticky top-0 z-50 col-2 row-1 flex flex-row overflow-hidden"
        style={{ height: CELL_HEIGHT }}
    >
        <List
            items={COL_INDICATOR_CELLS.slice(1)}
            render={(_, index) => (
                <div
                    key={index}
                    className="text-primary/80 bg-sidebar flex flex-col items-center justify-center border-r-[0.5px] border-b border-l-[0.5px] text-xs select-none"
                    style={{
                        width: CELL_WIDTH,
                        height: CELL_HEIGHT,
                        borderLeft: index === 0 ? "none" : undefined,
                        borderRight: index === COLS - 1 ? "none" : undefined,
                    }}
                >
                    {SpreadsheetUtils.colIndexToText(index)}
                </div>
            )}
        />
    </div>
));

ColIndicatorCells.displayName = "ColIndicatorCells";

/** Component that renders all row/column indicators */
export const Indicators = () => (
    <>
        <EmptyIndicatorCell />
        <RowIndicatorCells />
        <ColIndicatorCells />
    </>
);
