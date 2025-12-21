import { Engine } from "@/engine/engine/engine";
import { CellState } from "@/engine/engine/types";
import { Timelapse, ValueType } from "@/engine/runtime";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";

type SpreadsheetState = Record<CellId, string>;

export const useRuntimeTestContext = () => {
    let cells: CellId[] = [];
    let timelapse: Timelapse = new Map();

    const reset = () => {
        cells = [];
        timelapse = new Map();
        SpreadsheetData.reset();
    };

    const initAndRun = (
        state: SpreadsheetState,
        steps = 1,
        callback?: (step: number) => void,
    ) => {
        reset();

        for (const [key, value] of Object.entries(state)) {
            const cellId = key as CellId;
            const formula = value as string;
            SpreadsheetData.update(cellId, { formula });
            cells.push(cellId);
        }

        for (let step = 0; step < steps; step++) {
            timelapse = Engine.evaluate({
                cells,
                timelapse,
                step,
                aliases: new Map(),
                powerMode: false,
                keyPress: undefined,
                keyHold: undefined,
            });
            callback?.(step);
        }
    };

    const getValues = (cellId: CellId) => {
        return timelapse.get(cellId);
    };

    const getValue = (cellId: CellId, step = 0) => {
        const value = timelapse.get(cellId);
        if (!value) return undefined;

        const state = Engine.getStateMap().get(cellId);
        if (!state) return undefined;

        switch (state) {
            case CellState.Constant:
                return value.get(1) ?? value.get(0);
            case CellState.Stateless:
            case CellState.Stateful:
                return value.get(step);
        }
    };

    const expectValue = (
        cellId: CellId,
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

    const expectError = (cellId: CellId, step = 0, error?: string) => {
        expect(timelapse.get(cellId)?.get(step)?.type).toBe(ValueType.Error);

        if (error) {
            expect(timelapse.get(cellId)?.get(step)?.value).toBe(error);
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
