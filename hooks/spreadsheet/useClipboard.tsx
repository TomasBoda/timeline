"use client";

import { SpreadsheetData } from "@/core/data";
import { SheetCellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { createContext, ReactNode, useContext, useState } from "react";

type CopyFunction = (cells: SheetCellId[]) => void;
type PasteFunction = (cell: SheetCellId) => SheetCellId[];

type ClipboardContextType = {
    clipboard: SheetCellId[];
    copy: CopyFunction;
    paste: PasteFunction;
};

const ClipboardContext = createContext<ClipboardContextType | undefined>(
    undefined,
);

/**
 * context provider that handles clipboard operations
 * e.g. copying/pasting cell contents
 */
export const ClipboardProvider = ({ children }: { children: ReactNode }) => {
    const [clipboard, setClipboard] = useState<SheetCellId[]>([]);

    /**
     * Copies the given cells into the clipboard
     * @param cells sheet-qualified IDs of the copied cells
     */
    const copy: CopyFunction = (cells: SheetCellId[]) => {
        setClipboard(cells);
    };

    /**
     * Pastes the clipboard cells (possibly copied from another sheet) starting at the given cell.
     * Relative references are shifted, references without the sheet prefix point to the target sheet.
     * @param cell sheet-qualified ID of the top-left target cell
     * @returns sheet-qualified IDs of the pasted cells
     */
    const paste: PasteFunction = (cell: SheetCellId): SheetCellId[] => {
        if (clipboard.length === 0) return [];

        const copyCellCoords = SpreadsheetUtils.cellIdToCoords(clipboard[0]);
        const pasteCellCoords = SpreadsheetUtils.cellIdToCoords(cell);

        const rowOffset = pasteCellCoords.ri - copyCellCoords.ri;
        const colOffset = pasteCellCoords.ci - copyCellCoords.ci;

        const targetSheet = SpreadsheetUtils.parseSheetCellId(cell).sheet!;

        const pastedCells: SheetCellId[] = [];

        for (const copiedCellId of clipboard) {
            const cellRow =
                SpreadsheetUtils.cellIdToCoords(copiedCellId).ri + rowOffset;
            const cellCol =
                SpreadsheetUtils.cellIdToCoords(copiedCellId).ci + colOffset;

            const copiedCellFormula =
                SpreadsheetData.get(copiedCellId)?.formula ?? undefined;
            if (!copiedCellFormula) continue;

            const newFormula = SpreadsheetUtils.shiftFormula(
                copiedCellFormula,
                colOffset,
                rowOffset,
            );

            const pasteCellId = SpreadsheetUtils.toSheetCellId(
                targetSheet,
                SpreadsheetUtils.cellCoordsToId({ ri: cellRow, ci: cellCol }),
            );

            pastedCells.push(pasteCellId);

            SpreadsheetData.update(pasteCellId, { formula: newFormula });
        }

        return pastedCells;
    };

    const values = { clipboard, copy, paste };

    return (
        <ClipboardContext.Provider value={values}>
            {children}
        </ClipboardContext.Provider>
    );
};

export const useClipboard = () => {
    const context = useContext(ClipboardContext);

    if (!context) {
        throw new Error("useClipboard must be used within a ClipboardContext");
    }

    return context;
};
