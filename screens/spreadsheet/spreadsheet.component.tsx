"use client";

import { useFormula } from "@/hooks/useFormula";
import { useSelection } from "@/hooks/useSelection";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import { useEffect, useMemo } from "react";
import { CellComponentProps } from "react-window";
import { SpreadsheetData } from "./spreadsheet.data";
import { SpreadsheetGrid, SpreadsheetGridCell } from "./spreadsheet.grid";
import { CellId } from "./spreadsheet.model";
import { SpreadsheetUtils } from "./spreadsheet.utils";
import { useTimelapse } from "@/hooks/useTimelapse";
import { useStepper } from "@/hooks/useStepper";
import { SPREADSHEET_COLS, SPREADSHEET_ROWS } from "./spreadsheet.constants";
import { ValueType } from "@/engine/runtime/runtime.model";

export const Spreadsheet = () => {
    const selection = useSelection();
    const formula = useFormula();
    const spreadsheet = useSpreadsheet();
    const timelapse = useTimelapse();
    const stepper = useStepper();

    const isSingleCellSelected = useMemo(() => {
        return (
            selection.selectedCells.start.ri ===
                selection.selectedCells.end.ri &&
            selection.selectedCells.start.ci === selection.selectedCells.end.ci
        );
    }, [selection.selectedCells]);

    const selectedCell = useMemo(() => {
        return SpreadsheetUtils.cellCoordsToId(selection.selectedCells.start);
    }, [selection.selectedCells]);

    const onCellClick = (cellId: CellId) => {
        requestAnimationFrame(() => {
            const cellElement = document.getElementById(cellId);
            if (cellElement) cellElement.focus();
        });

        formula.setValue(SpreadsheetData.get(cellId).formula);
    };

    const onCellSelectAll = () => {
        selection.selectAll();
    };

    const onCellKeyDown = (
        event: React.KeyboardEvent<HTMLDivElement>,
        cellId: CellId,
    ) => {
        if (event.metaKey) {
            if (event.key === "a") {
                return;
            }

            return;
        }

        if (event.key === "Backspace") {
            return;
        }

        switch (event.key) {
            default: {
                formula.focus();
            }
        }
    };

    useEffect(() => {
        SpreadsheetData.update(selectedCell, { formula: formula.value });
    }, [formula.value, selectedCell]);

    // Add global keyboard listener as fallback
    useEffect(() => {
        const handleGlobalKeyDown = (event: KeyboardEvent) => {
            if (event.metaKey) {
                if (event.key === "a") {
                    if (formula.isFocused) {
                        return;
                    }

                    event.preventDefault();
                    return onCellSelectAll();
                }
            }
        };

        document.addEventListener("keydown", handleGlobalKeyDown);

        return () =>
            document.removeEventListener("keydown", handleGlobalKeyDown);
    }, [formula.isFocused]);

    const Cell = ({ columnIndex, rowIndex, style }: CellComponentProps) => {
        const coords = { ri: rowIndex, ci: columnIndex };
        const cellId = SpreadsheetUtils.cellCoordsToId(coords);
        const isSelected = selection.isCellSelected(coords);
        const cell = spreadsheet.data[cellId];
        const value =
            timelapse.timelapse.get(cellId)?.[stepper.step] ?? undefined;

        const isError = value?.type === ValueType.Error;

        return (
            <SpreadsheetGridCell
                id={cellId}
                key={cellId}
                style={{
                    ...style,
                    ...SpreadsheetUtils.getCellStyle(cell, isSelected),
                    ...(isError &&
                    !(isSingleCellSelected && isSelected && formula.isFocused)
                        ? SpreadsheetUtils.getErrorStyle()
                        : {}),
                }}
                className="select-none"
                tabIndex={isSelected ? 0 : -1}
                onMouseDown={(event) => {
                    onCellClick(cellId);
                    selection.listeners.handleMouseDown(coords);
                }}
                onMouseEnter={() => selection.listeners.handleMouseMove(coords)}
                onMouseUp={() => selection.listeners.handleMouseUp()}
                /* onFocus={() => console.log("Cell received focus:", cellId)}
                onBlur={() => console.log("Cell lost focus:", cellId)} */
                onKeyDown={(event) => onCellKeyDown(event, cellId)}
            >
                {isSingleCellSelected && isSelected && formula.isFocused
                    ? formula.value
                    : isError
                      ? "#ERROR"
                      : (value?.value?.toString() ?? cell?.formula ?? "")}
            </SpreadsheetGridCell>
        );
    };

    return <SpreadsheetGrid cell={Cell} />;
};
