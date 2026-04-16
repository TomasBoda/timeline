"use client";

import { Value, ValueType } from "@/core/spreadsheet-engine/runtime";
import { Cell, CellId } from "@/core/types";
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
    /** Row index of the cell */
    ri: number;
    /** Column index of the cell */
    ci: number;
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

    const selectedCellId = useMemo(() => {
        if (!selection.selection?.start) return undefined;
        return SpreadsheetUtils.cellIdToCoords(selection.selection.start);
    }, [selection]);

    const cellData: CellData[] = useMemo(() => {
        return Object.entries(spreadsheet.data).map(([key, data]) => {
            const cellId = key as CellId;
            const { ri, ci } = SpreadsheetUtils.cellIdToCoords(cellId);

            const formulaValue = data?.formula ?? undefined;

            const timelapseValue = engine.get(cellId, stepper.step);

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

            return {
                cellId,
                ri,
                ci,
                value,
                runtimeValue: timelapseValue,
                isError,
                isEditing,
                data,
            };
        });
    }, [
        spreadsheet.data,
        engine,
        stepper.step,
        formula.isFocused,
        selectedCellId,
    ]);

    return cellData;
};
