import { Engine, GRAPH } from "@/engine/engine";
import { ValueType } from "@/engine/runtime";
import { Values } from "@/hooks/engine/useEngine";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";

type SpreadsheetState = Record<CellId, string>;

export const useRuntime = () => {
    let cells: CellId[] = [];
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
    ) => {
        reset();

        for (const [key, value] of Object.entries(state)) {
            const cellId = key as CellId;
            const formula = value as string;
            SpreadsheetData.update(cellId, { formula });
            cells.push(cellId);

            Engine.build([cellId], 0, {}, {});
        }

        for (let step = 0; step < steps; step++) {
            values = Engine.run(step, {});
            callback?.(step);
        }
    };

    const getValues = (cellId: CellId) => {
        return values.get(cellId) ?? [];
    };

    const getValue = (cellId: CellId, step = 0) => {
        const value = values.get(cellId);
        if (!value) return undefined;

        const type = GRAPH.get(cellId)?.type;
        if (!type) return undefined;

        switch (type) {
            case "constant":
                return value.values[1] ?? value.values[0];
            case "stateful":
                return value.values[step];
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
        expect(values.get(cellId)?.values[step]?.type).toBe(ValueType.Error);

        if (error) {
            expect(values.get(cellId)?.values[step]?.value).toBe(error);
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
