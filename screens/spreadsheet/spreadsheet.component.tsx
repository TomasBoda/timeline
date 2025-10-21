"use client";

import { useFormula } from "@/hooks/useFormula";
import { useSelection } from "@/hooks/useSelection";
import { CellComponentProps } from "react-window";
import { SpreadsheetGrid, SpreadsheetGridCell } from "./spreadsheet.grid";
import { SpreadsheetUtils } from "./spreadsheet.utils";

export const Spreadsheet = () => {
    const selection = useSelection();
    const formula = useFormula();

    const Cell = ({ columnIndex, rowIndex, style }: CellComponentProps) => {
        const coords = { ri: rowIndex, ci: columnIndex };
        const cellId = SpreadsheetUtils.cellCoordsToId(coords);
        const isSelected = selection.isCellSelected(coords);

        return (
            <SpreadsheetGridCell
                id={cellId}
                key={cellId}
                style={{
                    ...style,
                    backgroundColor: isSelected
                        ? "var(--muted)"
                        : "transparent",
                }}
                tabIndex={isSelected ? 0 : -1}
                onKeyDown={(event) => {}}
                onMouseDown={(event) => {
                    event.preventDefault();
                    selection.listeners.handleMouseDown(coords);
                }}
                onMouseEnter={() => selection.listeners.handleMouseMove(coords)}
                onMouseUp={() => selection.listeners.handleMouseUp()}
            ></SpreadsheetGridCell>
        );
    };

    return <SpreadsheetGrid cell={Cell} />;
};
