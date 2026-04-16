import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { useMemo } from "react";
import { useSelection } from "./useSelection";
import { useSpreadsheet } from "../engine/useSpreadsheet";

/** Hook that manages the font formatting of spreadsheet cells */
export const useFont = () => {
    const spreadsheet = useSpreadsheet();
    const selection = useSelection();

    /** Generates an array of selected cells IDs */
    const selectedCells: CellId[] = useMemo(() => {
        if (!selection.normalized?.start || !selection.normalized?.end) {
            return [];
        }

        const cells = SpreadsheetUtils.getSelectedCells(
            SpreadsheetUtils.cellIdToCoords(selection.normalized.start),
            SpreadsheetUtils.cellIdToCoords(selection.normalized.end),
        );

        return cells;
    }, [selection]);

    /** Returns true if all cells in the selection are bold */
    const isBold = useMemo(() => {
        if (selectedCells.length === 0) return false;

        return selectedCells.every(
            (cellId) => spreadsheet.data[cellId]?.bold ?? false,
        );
    }, [selectedCells, spreadsheet.data]);

    /** Toggles bold formatting for selected cells */
    const onBoldClick = () => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { bold: !isBold });
        }
    };

    /** Returns true if all cells in the selection are italic */
    const isItalic = useMemo(() => {
        if (selectedCells.length === 0) return false;

        return selectedCells.every(
            (cellId) => spreadsheet.data[cellId]?.italic ?? false,
        );
    }, [selectedCells, spreadsheet.data]);

    /** Toggles italic formatting for selected cells */
    const onItalicClick = () => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { italic: !isItalic });
        }
    };

    /** Returns true if all cells in the selection are underlined */
    const isUnderline = useMemo(() => {
        if (selectedCells.length === 0) return false;

        return selectedCells.every(
            (cellId) => spreadsheet.data[cellId]?.underline ?? false,
        );
    }, [selectedCells, spreadsheet.data]);

    /** Toggles underline formatting for selected cells */
    const onUnderlineClick = () => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { underline: !isUnderline });
        }
    };

    /** Returns the font size of the selected cells or undefined if there is more than one font size */
    const fontSize = useMemo(() => {
        if (selectedCells.length === 0) return 12;

        const fontSizes = selectedCells.map(
            (cellId) => spreadsheet.data[cellId]?.fontSize ?? 12,
        );

        return new Set(fontSizes).size > 1 ? undefined : fontSizes[0];
    }, [selectedCells, spreadsheet.data]);

    /** Changes the font size for selected cells */
    const onFontSizeChange = (value: number) => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { fontSize: value });
        }
    };

    return {
        isBold,
        isItalic,
        isUnderline,
        fontSize,
        onBoldClick,
        onItalicClick,
        onUnderlineClick,
        onFontSizeChange,
    };
};
