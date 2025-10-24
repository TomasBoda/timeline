import { ReactNode, UIEvent } from "react";
import { CellComponentProps, Grid as ReactWindowGrid } from "react-window";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
    SPREADSHEET_COLS,
    SPREADSHEET_ROWS,
} from "./spreadsheet.constants";

interface SpreadsheetVirtualizedProps {
    cell: (props: CellComponentProps) => ReactNode;
    onScroll?: (scrollTop: number, scrollLeft: number) => void;
}

export const SpreadsheetVirtualized = ({
    cell,
    onScroll,
}: SpreadsheetVirtualizedProps) => {
    return (
        <ReactWindowGrid
            cellComponent={cell}
            cellProps={{}}
            columnCount={SPREADSHEET_COLS}
            columnWidth={CELL_WIDTH}
            rowCount={SPREADSHEET_ROWS}
            rowHeight={CELL_HEIGHT}
            style={{ width: "100%", height: "100%", overflow: "auto" }}
            onScroll={(event: UIEvent<HTMLDivElement>) => {
                if (onScroll) {
                    onScroll(
                        event.currentTarget.scrollTop,
                        event.currentTarget.scrollLeft,
                    );
                }
            }}
            tabIndex={-1}
        />
    );
};
