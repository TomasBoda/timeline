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

export const Spreadsheet = () => {
    const selection = useSelection();
    const formula = useFormula();
    const { data } = useSpreadsheet();

    const selectedCell = useMemo(() => {
        return SpreadsheetUtils.cellCoordsToId(selection.selectedCells.start);
    }, [selection.selectedCells]);

    const onCellClick = (cellId: CellId) => {
        formula.focus();
        formula.setValue(SpreadsheetData.get(cellId).formula);
    };

    useEffect(() => {
        SpreadsheetData.update(selectedCell, { formula: formula.value });
    }, [formula.value, selectedCell]);

    const Cell = ({ columnIndex, rowIndex, style }: CellComponentProps) => {
        const coords = { ri: rowIndex, ci: columnIndex };
        const cellId = SpreadsheetUtils.cellCoordsToId(coords);
        const isSelected = selection.isCellSelected(coords);
        const cell = data[cellId];

        return (
            <SpreadsheetGridCell
                id={cellId}
                key={cellId}
                style={{
                    ...style,
                    color: cell?.color ?? "#000000",
                    backgroundColor:
                        cell?.background ??
                        (isSelected ? "var(--muted)" : "transparent"),
                    fontWeight: cell?.bold ? "bold" : "normal",
                    fontStyle: cell?.italic ? "italic" : "normal",
                    textDecoration: cell?.underline ? "underline" : "none",
                    fontSize: cell?.fontSize ?? 12,
                }}
                tabIndex={isSelected ? 0 : -1}
                onMouseDown={(event) => {
                    event.preventDefault();
                    onCellClick(cellId);
                    selection.listeners.handleMouseDown(coords);
                }}
                onMouseEnter={() => selection.listeners.handleMouseMove(coords)}
                onMouseUp={() => selection.listeners.handleMouseUp()}
            >
                {cell?.formula}
            </SpreadsheetGridCell>
        );
    };

    return <SpreadsheetGrid cell={Cell} />;
};
