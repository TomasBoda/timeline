"use client";

import { useVirtualization } from "@/core/rendering-engine";
import { Value, ValueType } from "@/core/spreadsheet-engine/runtime";
import { Cell, CellCoords, CellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { useMemo } from "react";
import { useFormula } from "../spreadsheet/useFormula";
import { useSelection } from "../spreadsheet/useSelection";
import { useEngine } from "./useEngine";
import { useSpreadsheet } from "./useSpreadsheet";
import { useStepper } from "./useStepper";

/** Type representing a cell data */
export interface CellData {
    /** Cell ID */
    cellId: CellId;
    /** Cell coords */
    coords: CellCoords;
    /** String value of the cell */
    value: string;
    /** Runtime value of the cell */
    runtimeValue?: Value;
    /** Whether the cell has an error */
    isError: boolean;
    /** Whether the cell is being edited */
    isEditing: boolean;
    /** Data of the cell */
    data: Cell;
}

/** Helper hook that handles/generates spreadsheet cell data */
export const useCellData = (): CellData[] => {
    const spreadsheet = useSpreadsheet();
    const formula = useFormula();
    const selection = useSelection();
    const engine = useEngine();
    const stepper = useStepper();
    const virtualization = useVirtualization();

    const selectedCellId = useMemo(() => {
        if (!selection.selection?.start) return undefined;
        return SpreadsheetUtils.cellIdToCoords(selection.selection.start);
    }, [selection]);

    const { toSheetCellId } = spreadsheet;

    const cellData: CellData[] = useMemo(() => {
        const { rowStart, rowEnd, colStart, colEnd } =
            virtualization.visibleRange;

        const cells: CellData[] = [];

        for (let ri = rowStart; ri <= rowEnd; ri++) {
            for (let ci = colStart; ci <= colEnd; ci++) {
                const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
                const sheetCellId = toSheetCellId(cellId);
                const data = spreadsheet.data[sheetCellId];
                if (!data) continue;

                const formulaValue = data.formula;
                const timelapseValue = engine.get(sheetCellId, stepper.step);

                const formattedValue = !formulaValue.trim().startsWith("=")
                    ? formulaValue
                    : SpreadsheetUtils.getFormattedCellValue(
                          timelapseValue ?? {
                              type: ValueType.Error,
                              value: "#ERROR",
                          },
                      );

                const isError = timelapseValue?.type === ValueType.Error;

                const isEditing =
                    formula.isFocused &&
                    ri == selectedCellId?.ri &&
                    ci == selectedCellId?.ci;

                const value = isEditing
                    ? formulaValue
                    : (formattedValue ?? formulaValue ?? "");

                cells.push({
                    cellId,
                    coords: { ri, ci },
                    value,
                    runtimeValue: timelapseValue,
                    isError,
                    isEditing,
                    data,
                });
            }
        }

        return cells;
    }, [
        virtualization.visibleRange,
        spreadsheet.data,
        toSheetCellId,
        engine,
        stepper.step,
        formula.isFocused,
        selectedCellId,
    ]);

    return cellData;
};
