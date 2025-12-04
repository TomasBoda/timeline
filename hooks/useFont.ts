import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { useMemo } from "react";
import { useSelection } from "./useSelection";
import { useSpreadsheet } from "./useSpreadsheet";

export const useFont = () => {
    const spreadsheet = useSpreadsheet();
    const selection = useSelection();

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

    const isBold = useMemo(() => {
        if (selectedCells.length === 0) return false;

        return selectedCells.every(
            (cellId) => spreadsheet.data[cellId]?.bold ?? false,
        );
    }, [selectedCells, spreadsheet.data]);

    const onBoldClick = () => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { bold: !isBold });
        }
    };

    const isItalic = useMemo(() => {
        if (selectedCells.length === 0) return false;

        return selectedCells.every(
            (cellId) => spreadsheet.data[cellId]?.italic ?? false,
        );
    }, [selectedCells, spreadsheet.data]);

    const onItalicClick = () => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { italic: !isItalic });
        }
    };

    const isUnderline = useMemo(() => {
        if (selectedCells.length === 0) return false;

        return selectedCells.every(
            (cellId) => spreadsheet.data[cellId]?.underline ?? false,
        );
    }, [selectedCells, spreadsheet.data]);

    const onUnderlineClick = () => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { underline: !isUnderline });
        }
    };

    const fontSize = useMemo(() => {
        if (selectedCells.length === 0) return 12;

        const fontSizes = selectedCells.map(
            (cellId) => spreadsheet.data[cellId]?.fontSize ?? 12,
        );

        return new Set(fontSizes).size > 1 ? undefined : fontSizes[0];
    }, [selectedCells, spreadsheet.data]);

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
