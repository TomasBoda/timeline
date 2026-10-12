"use client";

import { SpreadsheetData } from "@/core/data";
import { SheetCellId, TextAlign } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { useMemo } from "react";
import { useSpreadsheet } from "../engine/useSpreadsheet";
import { useSelection } from "./useSelection";

/** Hook that manages the alignment of spreadsheet cells */
export const useAlignment = () => {
    const selection = useSelection();
    const spreadsheet = useSpreadsheet();

    const selectedCells: SheetCellId[] = useMemo(() => {
        if (!selection.normalized?.start || !selection.normalized?.end) {
            return [];
        }

        const cells = SpreadsheetUtils.getSelectedCells(
            SpreadsheetUtils.cellIdToCoords(selection.normalized.start),
            SpreadsheetUtils.cellIdToCoords(selection.normalized.end),
        );

        return cells.map(spreadsheet.toSheetCellId);
    }, [selection, spreadsheet.toSheetCellId]);

    const alignment = useMemo(() => {
        if (selectedCells.length === 0) return "left";

        const alignments = selectedCells.map(
            (cellId) => spreadsheet.data[cellId]?.align ?? "left",
        );

        return new Set(alignments).size > 1 ? undefined : alignments[0];
    }, [selectedCells, spreadsheet.data]);

    const onAlignmentChange = (value: TextAlign) => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { align: value });
        }
    };

    return { alignment, onAlignmentChange };
};
