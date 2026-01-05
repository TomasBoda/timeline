"use client";

import { CellState, Engine } from "@/engine/engine";
import { Value, ValueType } from "@/engine/runtime";
import { Cell, CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { useMemo } from "react";
import { useFormula } from "./useFormula";
import { useSelection } from "./useSelection";
import { useSpreadsheet } from "./useSpreadsheet";
import { useStepper } from "./useStepper";
import { useTimelapse } from "./useTimelapse";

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
    const timelapse = useTimelapse();
    const stepper = useStepper();

    const firstSelectedCell = useMemo(() => {
        if (!selection.selection?.start) return undefined;
        return SpreadsheetUtils.cellIdToCoords(selection.selection.start);
    }, [selection]);

    const cellData: CellData[] = useMemo(() => {
        return Object.entries(spreadsheet.data).map(([key, data]) => {
            const cellId = key as CellId;
            const { ri, ci } = SpreadsheetUtils.cellIdToCoords(cellId);

            const formulaValue = data?.formula ?? undefined;

            const state = Engine.getStateMap().get(cellId);
            const values = timelapse.timelapse.get(cellId);

            let timelapseValue: Value | undefined;

            switch (state) {
                case CellState.Constant:
                    timelapseValue = values?.get(1) ?? values?.get(0);
                    break;
                case CellState.Stateless:
                case CellState.Stateful:
                    timelapseValue = values?.get(stepper.step);
                    break;
            }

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
                ri == firstSelectedCell?.ri &&
                ci == firstSelectedCell?.ci;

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
        timelapse.timelapse,
        stepper.step,
        formula.isFocused,
        firstSelectedCell,
    ]);

    return cellData;
};
