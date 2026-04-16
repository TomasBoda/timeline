"use client";

import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { useMemo } from "react";
import { useSelection } from "./useSelection";
import { useSpreadsheet } from "../engine/useSpreadsheet";

/** Hook that manages the alignment of spreadsheet cells */
export const useAlignment = () => {
    const selection = useSelection();
    const spreadsheet = useSpreadsheet();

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

    const alignment = useMemo(() => {
        if (selectedCells.length === 0) return "left";

        const alignments = selectedCells.map(
            (cellId) => spreadsheet.data[cellId]?.align ?? "left",
        );

        return new Set(alignments).size > 1 ? undefined : alignments[0];
    }, [selectedCells, spreadsheet.data]);

    const onAlignmentChange = (value: "left" | "center" | "right") => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { align: value });
        }
    };

    return { alignment, onAlignmentChange };
};
