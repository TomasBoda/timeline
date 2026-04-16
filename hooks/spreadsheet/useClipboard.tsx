"use client";

import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { createContext, ReactNode, useContext, useState } from "react";

type CopyFunction = (cells: CellId[]) => void;
type PasteFunction = (cell: CellId) => CellId[];

type ClipboardContextType = {
    clipboard: CellId[];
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
    const [clipboard, setClipboard] = useState<CellId[]>([]);

    const copy: CopyFunction = (cells: CellId[]) => {
        setClipboard(cells);
    };

    const paste: PasteFunction = (cell: CellId): CellId[] => {
        if (clipboard.length === 0) return [];

        const copyCellCoords = SpreadsheetUtils.cellIdToCoords(clipboard[0]);
        const pasteCellCoords = SpreadsheetUtils.cellIdToCoords(cell);

        const rowOffset = pasteCellCoords.ri - copyCellCoords.ri;
        const colOffset = pasteCellCoords.ci - copyCellCoords.ci;

        const regex = /\$?[A-Z]+\$?\d+/g;

        const pastedCells: CellId[] = [];

        for (const copiedCellId of clipboard) {
            const cellRow =
                SpreadsheetUtils.cellIdToCoords(copiedCellId).ri + rowOffset;
            const cellCol =
                SpreadsheetUtils.cellIdToCoords(copiedCellId).ci + colOffset;

            const copiedCellFormula =
                SpreadsheetData.get(copiedCellId)?.formula ?? undefined;
            if (!copiedCellFormula) continue;

            const newFormula = copiedCellFormula.replace(regex, (match) =>
                SpreadsheetUtils.shiftCellReference(
                    match,
                    colOffset,
                    rowOffset,
                ),
            );

            const pasteCellId = SpreadsheetUtils.cellCoordsToId({
                ri: cellRow,
                ci: cellCol,
            });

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
