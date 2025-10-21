import { ReactNode } from "react";
import { CellComponentProps, Grid as ReactWindowGrid } from "react-window";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
    SPREADSHEET_COLS,
    SPREADSHEET_ROWS,
} from "./spreadsheet.constants";

interface SpreadsheetGridProps {
    cell: (props: CellComponentProps) => ReactNode;
}

export const SpreadsheetGrid = ({ cell }: SpreadsheetGridProps) => {
    return (
        <ReactWindowGrid
            cellComponent={cell}
            cellProps={{}}
            columnCount={SPREADSHEET_COLS}
            columnWidth={CELL_WIDTH}
            rowCount={SPREADSHEET_ROWS}
            rowHeight={CELL_HEIGHT}
            style={{ width: "100%", height: "100%", overflow: "auto" }}
        />
    );
};
