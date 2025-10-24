import { cn } from "@/lib/utils";
import React, { ComponentProps, ReactNode, useCallback, useRef } from "react";
import { CellComponentProps } from "react-window";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
    SPREADSHEET_COL_CELLS,
    SPREADSHEET_ROW_CELLS,
} from "./spreadsheet.constants";
import { SpreadsheetUtils } from "./spreadsheet.utils";
import { SpreadsheetVirtualized } from "./spreadsheet.virtualized";

type SpreadsheetGridCellProps = ComponentProps<"div"> & {};

export const GridCell = ({
    className,
    children,
    style,
    ...props
}: SpreadsheetGridCellProps) => {
    return (
        <div
            className={cn(
                "flex cursor-default flex-col justify-center border-r border-b px-2 text-xs font-normal outline-none",
                className,
            )}
            style={{
                width: CELL_WIDTH,
                height: CELL_HEIGHT,
                flexShrink: 0,
                ...style,
            }}
            {...props}
        >
            {children}
        </div>
    );
};

export const SpreadsheetGridCell = React.memo(GridCell);

interface SpreadsheetGridProps {
    cell: (props: CellComponentProps) => ReactNode;
}

export const SpreadsheetGrid = ({ cell }: SpreadsheetGridProps) => {
    const rowIndicatorRef = useRef<HTMLDivElement>(null);
    const columnIndicatorRef = useRef<HTMLDivElement>(null);

    const handleGridScroll = (scrollTop: number, scrollLeft: number) => {
        if (rowIndicatorRef.current) {
            rowIndicatorRef.current.scrollTop = scrollTop;
        }

        if (columnIndicatorRef.current) {
            columnIndicatorRef.current.scrollLeft = scrollLeft;
        }
    };

    const IndicatorCell = useCallback(() => {
        return (
            <SpreadsheetGridCell
                className="bg-muted absolute top-0 left-0 z-20"
                style={{ width: CELL_WIDTH / 3 }}
            />
        );
    }, []);

    const RowCellPanel = useCallback(() => {
        return (
            <div
                ref={rowIndicatorRef}
                className="absolute top-0 left-0 flex flex-col overflow-hidden"
                style={{
                    width: CELL_WIDTH / 3,
                    height: "100%",
                    flexShrink: 0,
                }}
            >
                {SPREADSHEET_ROW_CELLS.map((_, index) => (
                    <SpreadsheetGridCell
                        className="bg-muted flex flex-col items-center justify-center"
                        style={{ width: CELL_WIDTH / 3 }}
                        key={index}
                    >
                        {index}
                    </SpreadsheetGridCell>
                ))}
            </div>
        );
    }, []);

    const ColCellPanel = useCallback(() => {
        return (
            <div
                ref={columnIndicatorRef}
                className="absolute top-0 left-0 flex overflow-hidden bg-green-100"
                style={{
                    width: "100%",
                    height: CELL_HEIGHT,
                    flexShrink: 0,
                }}
            >
                <SpreadsheetGridCell
                    className="bg-muted"
                    style={{ width: CELL_WIDTH / 3 }}
                />

                {SPREADSHEET_COL_CELLS.map((_, index) => (
                    <SpreadsheetGridCell
                        className="bg-muted flex flex-col items-center justify-center"
                        key={index}
                    >
                        {SpreadsheetUtils.colIndexToText(index)}
                    </SpreadsheetGridCell>
                ))}
            </div>
        );
    }, []);

    return (
        <div
            className="relative h-full w-full overflow-hidden"
            style={{ paddingLeft: CELL_WIDTH / 3, paddingTop: CELL_HEIGHT }}
        >
            <IndicatorCell />
            <RowCellPanel />
            <ColCellPanel />

            <SpreadsheetVirtualized cell={cell} onScroll={handleGridScroll} />
        </div>
    );
};
