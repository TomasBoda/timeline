"use client";

import { VirtualizedSpreadsheet } from "@/screens/spreadsheet/engine/spreadsheet.virtualized";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { useRef, KeyboardEvent, useMemo, useEffect } from "react";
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
import { CellData } from "../spreadsheet.component";
import { useSelection } from "@/hooks/useSelection";
import { useContainerRef } from "@/hooks/useContainerRef";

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

    const selection = useSelection();
    const { containerRef } = useContainerRef();

    useEffect(() => {
        containerRef?.current?.focus();
    }, [containerRef]);

    const onSpreadsheetScroll = (scrollTop: number, scrollLeft: number) => {
        if (!leftIndicatorRef.current || !topIndicatorRef.current) return;

        leftIndicatorRef.current.scrollTop = scrollTop;
        topIndicatorRef.current.scrollLeft = scrollLeft;
    };

    const selectedRows = useMemo(() => {
        const rows = new Set<number>();

        if (!selection.normalized?.start || !selection.normalized?.end)
            return rows;

        const startCoords = SpreadsheetUtils.cellIdToCoords(
            selection.normalized.start,
        );
        const endCoords = SpreadsheetUtils.cellIdToCoords(
            selection.normalized.end,
        );

        for (let ri = startCoords.ri; ri <= endCoords.ri; ri++) {
            rows.add(ri + 1);
        }

        return rows;
    }, [selection.normalized?.start, selection.normalized?.end]);

    const selectedCols = useMemo(() => {
        const cols = new Set<number>();

        if (!selection.normalized?.start || !selection.normalized?.end)
            return cols;

        const startCoords = SpreadsheetUtils.cellIdToCoords(
            selection.normalized.start,
        );
        const endCoords = SpreadsheetUtils.cellIdToCoords(
            selection.normalized.end,
        );

        for (let ci = startCoords.ci; ci <= endCoords.ci; ci++) {
            cols.add(ci + 1);
        }

        return cols;
    }, [selection.normalized?.start, selection.normalized?.end]);

    return (
        <div
            className="relative h-full w-full overflow-hidden outline-none focus:outline-none"
            style={{ paddingLeft: CELL_WIDTH / 3, paddingTop: CELL_HEIGHT }}
            onKeyDown={onKeyDown}
            tabIndex={-1}
            ref={containerRef}
        >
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
                    {ROW_INDICATOR_CELLS.map((_, index) => (
                        <div
                            key={index}
                            className="bg-muted text-primary/80 flex flex-col items-center justify-center border-r border-b text-xs select-none"
                            style={{
                                width: CELL_WIDTH / 3,
                                height: CELL_HEIGHT,
                                borderBottom: index === ROWS && "none",
                                ...(selectedRows.has(index) && {
                                    backgroundColor: "rgba(0, 0, 0, 0.07)",
                                }),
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
                    {COL_INDICATOR_CELLS.map((_, index) => (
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
                                ...(selectedCols.has(index) && {
                                    backgroundColor: "rgba(0, 0, 0, 0.07)",
                                }),
                            }}
                        >
                            {SpreadsheetUtils.colIndexToText(index - 1)}
                        </div>
                    ))}
                </div>
            </div>

            <div
                className="bg-muted absolute top-0 left-0 z-10 border-r border-b"
                style={{ width: CELL_WIDTH / 3, height: CELL_HEIGHT }}
            />

            <VirtualizedSpreadsheet
                data={data}
                onClick={onClick}
                onSpreadsheetScroll={onSpreadsheetScroll}
            />
        </div>
    );
};
