import { DEFAULT_SHEET } from "@/core/constants";
import { SpreadsheetData } from "@/core/data";
import { Engine, GRAPH } from "@/core/spreadsheet-engine/engine";
import { ValueType } from "@/core/spreadsheet-engine/runtime";
import { CellId, SheetCellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { Values } from "@/hooks/engine/useEngine";

type SpreadsheetState = Record<CellId | SheetCellId, string>;

/** Qualifies plain cell IDs with the default sheet (e.g. A1 → Sheet 1!A1) */
const qualify = (cellId: CellId | SheetCellId): SheetCellId =>
    SpreadsheetUtils.qualifyCellId(cellId, DEFAULT_SHEET);

export const useRuntime = () => {
    let cells: SheetCellId[] = [];
    let values: Values = new Map();

    const reset = () => {
        cells = [];
        values = new Map();
        SpreadsheetData.reset();
    };

    const initAndRun = (
        state: SpreadsheetState,
        steps = 1,
        callback?: (step: number) => void,
        sheets?: string[],
    ) => {
        reset();

        for (const [key, value] of Object.entries(state)) {
            const cellId = qualify(key as CellId);
            const formula = value as string;
            SpreadsheetData.update(cellId, { formula });
            cells.push(cellId);

            Engine.build([cellId], 0, { sheets }, {});
        }

        for (let step = 0; step < steps; step++) {
            values = Engine.run(step, {});
            callback?.(step);
        }
    };

    const getValues = (cellId: CellId | SheetCellId) => {
        return values.get(qualify(cellId)) ?? [];
    };

    const getValue = (cellId: CellId | SheetCellId, step = 0) => {
        const value = values.get(qualify(cellId));
        if (!value) return undefined;

        const type = GRAPH.get(qualify(cellId))?.type;
        if (!type) return undefined;

        switch (type) {
            case "constant":
                return value.values[1] ?? value.values[0];
            case "stateful":
                return value.values[step];
        }
    };

    const expectValue = (
        cellId: CellId | SheetCellId,
        step = 0,
        type: ValueType,
        value?: any,
    ) => {
        const actual = getValue(cellId, step);
        expect(actual).toBeDefined();
        expect(actual!.type).toBe(type);

        if (value) {
            expect(actual!.value).toBe(value);
        }
    };

    const expectError = (
        cellId: CellId | SheetCellId,
        step = 0,
        error?: string,
    ) => {
        const cellValues = values.get(qualify(cellId))?.values;
        expect(cellValues?.[step]?.type).toBe(ValueType.Error);

        if (error) {
            expect(cellValues?.[step]?.value).toBe(error);
        }
    };

    return {
        reset,
        initAndRun,
        getValue,
        getValues,
        expectValue,
        expectError,
    };
};
