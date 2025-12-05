"use client";

import { Processor } from "@/engine/processor";
import { Value, ValueType } from "@/engine/runtime";
import { useContainerRef } from "@/hooks/useContainerRef";
import { useFormula } from "@/hooks/useFormula";
import { useMetaKey } from "@/hooks/useMetaKey";
import { useReference } from "@/hooks/useReference";
import { useSelection } from "@/hooks/useSelection";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import { useStepper } from "@/hooks/useStepper";
import { useTimelapse } from "@/hooks/useTimelapse";
import { VirtualizedSpreadsheet } from "@/screens/spreadsheet/engine/spreadsheet.virtualized";
import { Cell, CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import {
    KeyboardEvent,
    useCallback,
    useEffect,
    useMemo,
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

export interface CellData {
    ri: number;
    ci: number;
    value: string;
    runtimeValue?: Value;
    isError: boolean;
    isEditing: boolean;
    data: Cell;
}

const useCellData = (): CellData[] => {
    const spreadsheet = useSpreadsheet();
    const formula = useFormula();
    const selection = useSelection();
    const timelapse = useTimelapse();
    const stepper = useStepper();

    const firstSelectedCell = useMemo(() => {
        if (!selection.selection?.start) return undefined;
        return SpreadsheetUtils.cellIdToCoords(selection.selection.start);
    }, [selection]);

    const cellData: CellData[] = useMemo(() => {
        return Object.entries(spreadsheet.data).map(([key, data]) => {
            const cellId = key as CellId;
            const { ri, ci } = SpreadsheetUtils.cellIdToCoords(cellId);

            const formulaValue = data?.formula ?? undefined;

            const state = Processor.getStateMap().get(cellId);
            const values = timelapse.timelapse.get(cellId);
            let timelapseValue: Value | undefined;

            switch (state) {
                case Processor.CellState.Constant:
                    timelapseValue = values?.get(1) ?? values?.get(0);
                    break;
                case Processor.CellState.Stateless:
                case Processor.CellState.Stateful:
                    timelapseValue = values?.get(stepper.step);
                    break;
            }

            const formattedValue = !formulaValue.trim().startsWith("=")
                ? formulaValue
                : SpreadsheetUtils.getFormattedCellValue(
                      timelapseValue ?? {
                          type: ValueType.Error,
                          value: "#ERROR",
                      },
                  );

            const isError = timelapseValue?.type === ValueType.Error;

            const isEditing =
                formula.isFocused &&
                ri == firstSelectedCell?.ri &&
                ci == firstSelectedCell?.ci;

            const value = isEditing
                ? formulaValue
                : (formattedValue ?? formulaValue ?? "");

            return {
                ri,
                ci,
                value,
                runtimeValue: timelapseValue,
                isError,
                isEditing,
                data,
            };
        });
    }, [
        spreadsheet.data,
        timelapse.timelapse,
        stepper.step,
        formula.isFocused,
        firstSelectedCell,
    ]);

    return cellData;
};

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
    const { isMetaKeyDown } = useMetaKey();

    const isReferencing = isMetaKeyDown && formula.isFocused;

    const leftIndicatorRef = useRef<HTMLDivElement>(null);
    const topIndicatorRef = useRef<HTMLDivElement>(null);

    const { containerRef, spreadsheetRef } = useContainerRef();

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
                                borderBottom:
                                    index === ROWS ? "none" : undefined,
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
                                borderRight:
                                    index === COLS ? "none" : undefined,
                            }}
                        >
                            {SpreadsheetUtils.colIndexToText(index - 1)}
                        </div>
                    ))}
                </div>
            </div>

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
