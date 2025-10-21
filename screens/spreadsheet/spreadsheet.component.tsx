"use client";

import { useFormula } from "@/hooks/useFormula";
import { useSelection } from "@/hooks/useSelection";
import { CellComponentProps } from "react-window";
import { CELL_HEIGHT, CELL_WIDTH } from "./spreadsheet.constants";
import { SpreadsheetData } from "./spreadsheet.data";
import { SpreadsheetGrid } from "./spreadsheet.grid";
import { SpreadsheetUtils } from "./spreadsheet.utils";

export const Spreadsheet = () => {
    const selection = useSelection();
    const formula = useFormula();

    const Cell = ({ columnIndex, rowIndex, style }: CellComponentProps) => {
        const coords = { ri: rowIndex, ci: columnIndex };
        const cellId = SpreadsheetUtils.cellCoordsToId(coords);
        const isSelected = selection.isCellSelected(coords);

        return (
            <div
                id={cellId}
                key={cellId}
                className="border-b border-r flex items-center p-2 cursor-default outline-none"
                style={{
                    ...style,
                    width: CELL_WIDTH,
                    height: CELL_HEIGHT,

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
            >
                {SpreadsheetData.get(cellId)?.formula}
            </div>
        );
    };

    return (
        <div className="w-full h-full overflow-hidden relative">
            <SpreadsheetGrid cell={Cell} />
        </div>
    );
};
