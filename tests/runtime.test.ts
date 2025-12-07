import { Processor } from "@/engine/processor";
import { Timelapse, ValueType } from "@/engine/runtime";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";

describe("Runtime", () => {
    type SpreadsheetState = Record<CellId, string>;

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
            timelapse = Processor.process({
                cells,
                timelapse,
                step,
                datasets: new Map(),
                aliases: new Map(),
                powerMode: false,
                keyPress: undefined,
                keyHold: undefined,
            });
            callback?.(step);
        }
    };

    const getValue = (cellId: CellId, step = 0) => {
        const value = timelapse.get(cellId);
        if (!value) return undefined;

        const state = Processor.getStateMap().get(cellId);
        if (!state) return undefined;

        switch (state) {
            case Processor.CellState.Constant:
                return value.get(1) ?? value.get(0);
            case Processor.CellState.Stateless:
            case Processor.CellState.Stateful:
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

    beforeEach(() => {
        reset();
    });

    it("should evaluate numeric literals", () => {
        initAndRun({
            A1: "= 12",
            A2: "= 20.5",
            A3: "= 5.682",
        });

        expectValue("A1", 0, ValueType.Number, 12);
        expectValue("A2", 0, ValueType.Number, 20.5);
        expectValue("A3", 0, ValueType.Number, 5.682);
    });

    it("should evaluate boolean literals", () => {
        initAndRun({
            A1: "= TRUE",
            A2: "= FALSE",
        });

        expectValue("A1", 0, ValueType.Boolean, true);
        expectValue("A2", 0, ValueType.Boolean, false);
    });

    it("should evaluate string literals", () => {
        initAndRun({
            A1: '= "Hello, world!"',
            A2: '= "12"',
            A3: '= "20.5"',
            A4: '= "TRUE"',
            A5: '= "FALSE"',
        });

        expectValue("A1", 0, ValueType.String, "Hello, world!");
        expectValue("A2", 0, ValueType.String, "12");
        expectValue("A3", 0, ValueType.String, "20.5");
        expectValue("A4", 0, ValueType.String, "TRUE");
        expectValue("A5", 0, ValueType.String, "FALSE");
    });

    it("should evaluate additive binary expressions", () => {
        initAndRun({
            A1: "= 1 + 2",
            A2: "= 1 - 2",
            A3: "= 1 + 2 - 3",
            A4: "= 1 + (2 - 3)",
        });

        expectValue("A1", 0, ValueType.Number, 1 + 2);
        expectValue("A2", 0, ValueType.Number, 1 - 2);
        expectValue("A3", 0, ValueType.Number, 1 + 2 - 3);
        expectValue("A4", 0, ValueType.Number, 1 + (2 - 3));
    });

    it("should evaluate multiplicative binary expressions", () => {
        initAndRun({
            A1: "= 1 * 2",
            A2: "= 1 / 2",
            A3: "= 1 % 2",
            A4: "= 2 * 3 / 4",
            A5: "= 2 * (3 / 4)",
        });

        expectValue("A1", 0, ValueType.Number, 1 * 2);
        expectValue("A2", 0, ValueType.Number, 1 / 2);
        expectValue("A3", 0, ValueType.Number, 1 % 2);
        expectValue("A4", 0, ValueType.Number, (2 * 3) / 4);
        expectValue("A5", 0, ValueType.Number, 2 * (3 / 4));
    });

    it("should evaluate binary expressions", () => {
        initAndRun({
            A1: "= 1 + 2 * 3",
            A2: "= (1 + 2) * 3",
            A3: "= 1 + (2 * 3)",
            A4: "= 1 - 2 / 3",
            A5: "= (1 - 2) / 3",
            A6: "= 1 - (2 / 3)",
            A7: "= 1 + 2 % 3",
            A8: "= (1 + 2) % 3",
            A9: "= 1 + (2 % 3)",
        });

        expectValue("A1", 0, ValueType.Number, 1 + 2 * 3);
        expectValue("A2", 0, ValueType.Number, (1 + 2) * 3);
        expectValue("A3", 0, ValueType.Number, 1 + 2 * 3);
        expectValue("A4", 0, ValueType.Number, 1 - 2 / 3);
        expectValue("A5", 0, ValueType.Number, (1 - 2) / 3);
        expectValue("A6", 0, ValueType.Number, 1 - 2 / 3);
        expectValue("A7", 0, ValueType.Number, 1 + (2 % 3));
        expectValue("A8", 0, ValueType.Number, (1 + 2) % 3);
        expectValue("A9", 0, ValueType.Number, 1 + (2 % 3));
    });

    // TODO: add tests for unary expressions

    it("should evaluate relational expressions", () => {
        initAndRun({
            A1: "= 1 == 2",
            A2: "= 1 != 2",
            A3: "= 1 > 2",
            A4: "= 1 < 2",
            A5: "= 1 >= 2",
            A6: "= 1 <= 2",
        });

        // @ts-ignore
        expectValue("A1", 0, ValueType.Boolean, 1 == 2);
        // @ts-ignore
        expectValue("A2", 0, ValueType.Boolean, 1 != 2);
        expectValue("A3", 0, ValueType.Boolean, 1 > 2);
        expectValue("A4", 0, ValueType.Boolean, 1 < 2);
        expectValue("A5", 0, ValueType.Boolean, 1 >= 2);
        expectValue("A6", 0, ValueType.Boolean, 1 <= 2);
    });

    it("should evaluate cell literals", () => {
        initAndRun({
            A1: "= A2",
            A2: '= "Hello, world!"',
        });

        expectValue("A1", 0, ValueType.String, "Hello, world!");
        expectValue("A2", 0, ValueType.String, "Hello, world!");

        initAndRun({
            A1: "= A2",
            A2: "= A3",
            A3: "= TRUE",
        });

        expectValue("A1", 0, ValueType.Boolean, true);
        expectValue("A2", 0, ValueType.Boolean, true);
        expectValue("A3", 0, ValueType.Boolean, true);

        initAndRun({
            A1: "= A2 + A3",
            A2: "= 2",
            A3: "= 5",
        });

        expectValue("A1", 0, ValueType.Number, 7);
        expectValue("A2", 0, ValueType.Number, 2);
        expectValue("A3", 0, ValueType.Number, 5);
    });

    it("should evaluate time-aware cell literals", () => {
        initAndRun(
            {
                A1: "= 1 => A1[-1] + 1",
                A2: "= A1 + 5",
            },
            10,
            (step: number) => {
                expectValue("A1", step, ValueType.Number, step + 1);
                expectValue("A2", step, ValueType.Number, step + 1 + 5);
            },
        );
    });

    it("should negative timelapse step value to 0", () => {
        initAndRun(
            {
                A1: "= 1 => A1[-1] + 1",
                A2: "= A1[-5]",
            },
            10,
            (step: number) => {
                expectValue("A1", step, ValueType.Number, step + 1);
                expectValue(
                    "A2",
                    step,
                    ValueType.Number,
                    Math.max(0, step + 1 - 5),
                );
            },
        );
    });

    it("should store only two values for a constant cell", () => {
        initAndRun(
            {
                A1: "= 1",
            },
            10,
        );

        expect(Processor.getStateMap().get("A1")).toBe(
            Processor.CellState.Constant,
        );
        expect(timelapse.get("A1")?.size).toBe(2);
    });

    it("should store only one value for a stateless cell", () => {
        initAndRun(
            {
                A1: "= 1 => A1[-1] + 1",
                A2: "= A1 + 5",
            },
            10,
        );

        expect(Processor.getStateMap().get("A2")).toBe(
            Processor.CellState.Stateless,
        );
        expect(timelapse.get("A2")?.size).toBe(1);
    });

    it("should store every value for a stateful cell", () => {
        initAndRun(
            {
                A1: "= 1 => A1[-1] + 1",
            },
            10,
        );

        expect(Processor.getStateMap().get("A1")).toBe(
            Processor.CellState.Stateful,
        );
        expect(timelapse.get("A1")?.size).toBe(10);
    });

    it("should evaluate constant, stateless and stateful cells", () => {
        initAndRun(
            {
                A1: "= 1",
                A2: "= A1 + A3",
                A3: "= 1 => A3[-1] + 1",
            },
            10,
            (step: number) => {
                expectValue("A1", step, ValueType.Number, 1);
                expectValue("A2", step, ValueType.Number, 1 + (step + 1));
                expectValue("A3", step, ValueType.Number, step + 1);
            },
        );

        expect(Processor.getStateMap().get("A1")).toBe(
            Processor.CellState.Constant,
        );
        expect(timelapse.get("A1")?.size).toBe(2);

        expect(Processor.getStateMap().get("A2")).toBe(
            Processor.CellState.Stateless,
        );
        expect(timelapse.get("A2")?.size).toBe(1);

        expect(Processor.getStateMap().get("A3")).toBe(
            Processor.CellState.Stateful,
        );
        expect(timelapse.get("A3")?.size).toBe(10);
    });

    it("should throw error on cell referencing itself in the same time step", () => {
        initAndRun(
            {
                A1: "= A1 + 1",
            },
            10,
        );

        expectError("A1", 0, "Cannot self-reference in the same time step");
    });

    it("should throw error on time-aware cell with no default formula", () => {
        initAndRun(
            {
                A1: "= A1[-1] + 1",
            },
            10,
        );

        expectError(
            "A1",
            0,
            "Cannot self-reference previous without a default formula",
        );
    });

    it("should throw error on default formula with previous dependencies", () => {
        initAndRun(
            {
                A1: "= B2[-5] => A1[-1]",
            },
            10,
        );

        expectError(
            "A1",
            0,
            "Default formula cannot have previous dependencies",
        );
    });

    // TODO: add tests for topological sorting cycle
});
