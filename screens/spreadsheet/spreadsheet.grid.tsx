import { ComponentProps, ReactNode, useRef } from "react";
import { CellComponentProps } from "react-window";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
    SPREADSHEET_COLS,
    SPREADSHEET_ROWS,
} from "./spreadsheet.constants";
import { cn } from "@/lib/utils";
import { SpreadsheetUtils } from "./spreadsheet.utils";
import { SpreadsheetVirtualized } from "./spreadsheet.virtualized";

type SpreadsheetGridCellProps = ComponentProps<"div"> & {};

export const SpreadsheetGridCell = ({
    className,
    children,
    style,
    ...props
}: SpreadsheetGridCellProps) => {
    return (
        <div
            className={cn(
                "border-b border-r cursor-default outline-none font-normal text-xs flex flex-col justify-center px-2",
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

    return (
        <div
            className="w-full h-full overflow-hidden relative"
            style={{ paddingLeft: CELL_WIDTH / 3, paddingTop: CELL_HEIGHT }}
        >
            <SpreadsheetGridCell
                className="absolute top-0 left-0 z-20 bg-muted"
                style={{ width: CELL_WIDTH / 3 }}
            />

            <div
                ref={rowIndicatorRef}
                className="flex flex-col absolute top-0 left-0 overflow-hidden"
                style={{
                    width: CELL_WIDTH / 3,
                    height: "100%",
                    flexShrink: 0,
                }}
            >
                {Array.from({ length: SPREADSHEET_ROWS + 1 }).map(
                    (_, index) => (
                        <SpreadsheetGridCell
                            className="bg-muted flex flex-col items-center justify-center"
                            style={{ width: CELL_WIDTH / 3 }}
                            key={index}
                        >
                            {index}
                        </SpreadsheetGridCell>
                    ),
                )}
            </div>

            <div
                ref={columnIndicatorRef}
                className="flex absolute top-0 left-0 bg-green-100 overflow-hidden"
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

                {Array.from({ length: SPREADSHEET_COLS }).map((_, index) => (
                    <SpreadsheetGridCell
                        className="bg-muted flex flex-col items-center justify-center"
                        key={index}
                    >
                        {SpreadsheetUtils.colIndexToText(index)}
                    </SpreadsheetGridCell>
                ))}
            </div>

            <SpreadsheetVirtualized cell={cell} onScroll={handleGridScroll} />
        </div>
    );
};
