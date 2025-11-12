"use client";

import { useContainerRef } from "@/hooks/useContainerRef";
import { VirtualizedSpreadsheet } from "@/screens/spreadsheet/engine/spreadsheet.virtualized";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { KeyboardEvent, useRef } from "react";
import { CellData } from "../spreadsheet.component";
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

interface SpreadsheetWrapperProps {
    data: CellData[];
    onClick: (cellId: CellId) => void;
    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
}

export const SpreadsheetWrapper = ({
    data,
    onClick,
    onKeyDown,
}: SpreadsheetWrapperProps) => {
    const leftIndicatorRef = useRef<HTMLDivElement>(null);
    const topIndicatorRef = useRef<HTMLDivElement>(null);

    const { containerRef } = useContainerRef();

    // scroll row/col indicators on grid scroll
    const onSpreadsheetScroll = (scrollTop: number, scrollLeft: number) => {
        if (!leftIndicatorRef.current || !topIndicatorRef.current) return;

        leftIndicatorRef.current.scrollTop = scrollTop;
        topIndicatorRef.current.scrollLeft = scrollLeft;
    };

    return (
        <div
            className="relative h-full w-full overflow-hidden outline-none focus:outline-none"
            style={{ paddingLeft: CELL_WIDTH / 3, paddingTop: CELL_HEIGHT }}
            onKeyDown={onKeyDown}
            tabIndex={-1}
            ref={containerRef}
        >
            <div
                className="bg-muted absolute top-0 left-0 z-10 border-r border-b"
                style={{ width: CELL_WIDTH / 3, height: CELL_HEIGHT }}
            />

            <div
                ref={leftIndicatorRef}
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
                    {ROW_INDICATOR_CELLS.map((index) => (
                        <div
                            key={index}
                            className="bg-muted text-primary/80 flex flex-col items-center justify-center border-r border-b text-xs select-none"
                            style={{
                                width: CELL_WIDTH / 3,
                                height: CELL_HEIGHT,
                                borderBottom: index === ROWS && "none",
                            }}
                        >
                            {index}
                        </div>
                    ))}
                </div>
            </div>

            <div
                ref={topIndicatorRef}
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
                    {COL_INDICATOR_CELLS.map((index) => (
                        <div
                            key={index}
                            className="bg-muted text-primary/80 flex flex-col items-center justify-center border-r border-b text-xs select-none"
                            style={{
                                width:
                                    index === 0
                                        ? CELL_WIDTH / 3 + 0.5
                                        : CELL_WIDTH,
                                height: CELL_HEIGHT,
                                borderRight: index === COLS && "none",
                            }}
                        >
                            {SpreadsheetUtils.colIndexToText(index - 1)}
                        </div>
                    ))}
                </div>
            </div>

            <VirtualizedSpreadsheet
                data={data}
                onClick={onClick}
                onSpreadsheetScroll={onSpreadsheetScroll}
            />
        </div>
    );
};
