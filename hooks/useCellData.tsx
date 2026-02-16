"use client";

import { Value, ValueType } from "@/engine/runtime";
import { Cell, CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { useMemo } from "react";
import { useEngine } from "./useEngine";
import { useFormula } from "./useFormula";
import { useSelection } from "./useSelection";
import { useSpreadsheet } from "./useSpreadsheet";
import { useStepper } from "./useStepper";

export interface CellData {
    ri: number;
    ci: number;
    value: string;
    runtimeValue?: Value;
    isError: boolean;
    isEditing: boolean;
    data: Cell;
}

// helper hook that handles/generates spreadsheet cells data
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
