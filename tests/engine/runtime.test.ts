import { CellState, Engine } from "@/engine/engine";
import { ValueType } from "@/engine/runtime";
import { useRuntimeTestContext } from "../utils";

describe("Runtime", () => {
    const { reset, initAndRun, getValues, expectValue, expectError } =
        useRuntimeTestContext();

    beforeEach(() => {
        reset();
    });

    // numeric literals

    it("should evaluate numeric literals", () => {
        initAndRun({
            A1: "= 12",
            A2: "= 20.5",
            A3: "= 5.682",

            A4: "= -12",
            A5: "= -20.5",
            A6: "= -5.682",
        });

        expectValue("A1", 0, ValueType.Number, 12);
        expectValue("A2", 0, ValueType.Number, 20.5);
        expectValue("A3", 0, ValueType.Number, 5.682);

        expectValue("A4", 0, ValueType.Number, -12);
        expectValue("A5", 0, ValueType.Number, -20.5);
        expectValue("A6", 0, ValueType.Number, -5.682);
    });

    // boolean literals

    it("should evaluate boolean literals", () => {
        initAndRun({
            A1: "= TRUE",
            A2: "= FALSE",

            A3: "= !TRUE",
            A4: "= !FALSE",
        });

        expectValue("A1", 0, ValueType.Boolean, true);
        expectValue("A2", 0, ValueType.Boolean, false);

        expectValue("A3", 0, ValueType.Boolean, false);
        expectValue("A4", 0, ValueType.Boolean, true);
    });

    // string literals

    it("should evaluate string literals", () => {
        initAndRun({
            A1: '= ""',
            A2: '= "   "',
            A3: '= "Hello, world!"',
            A4: '= "12"',
            A5: '= "20.5"',
            A6: '= "TRUE"',
            A7: '= "FALSE"',
        });

        expectValue("A1", 0, ValueType.String, "");
        expectValue("A2", 0, ValueType.String, "   ");
        expectValue("A3", 0, ValueType.String, "Hello, world!");
        expectValue("A4", 0, ValueType.String, "12");
        expectValue("A5", 0, ValueType.String, "20.5");
        expectValue("A6", 0, ValueType.String, "TRUE");
        expectValue("A7", 0, ValueType.String, "FALSE");
    });

    // null literals

    it("should evaluate null literals", () => {
        initAndRun({
            A1: "= NULL",
            A2: "= null",
            A3: "= Null",
        });

        expectValue("A1", 0, ValueType.Null, null);
        expectValue("A2", 0, ValueType.Null, null);
        expectValue("A3", 0, ValueType.Null, null);
    });

    // cell literals

    it("should evaluate cell literals", () => {
        initAndRun({
            A1: "= 12",
            A2: "= A1",
            A3: "= A2",
            A4: "= A2 + A3",
        });

        expectValue("A1", 0, ValueType.Number, 12);
        expectValue("A2", 0, ValueType.Number, 12);
        expectValue("A3", 0, ValueType.Number, 12);
        expectValue("A4", 0, ValueType.Number, 24);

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

    // binary expressions

    it("should evaluate additive binary expressions", () => {
        initAndRun({
            A1: "= 1 + 2",
            A2: "= 1 - 2",
            A3: "= 1 + 2 - 3",
            A4: "= (1 + 2) - 3",
            A5: "= 1 + (2 - 3)",
        });

        expectValue("A1", 0, ValueType.Number, 1 + 2);
        expectValue("A2", 0, ValueType.Number, 1 - 2);
        expectValue("A3", 0, ValueType.Number, 1 + 2 - 3);
        expectValue("A4", 0, ValueType.Number, 1 + 2 - 3);
        expectValue("A5", 0, ValueType.Number, 1 + (2 - 3));
    });

    it("should evaluate multiplicative binary expressions", () => {
        initAndRun({
            A1: "= 1 * 2",
            A2: "= 1 / 2",
            A3: "= 1 % 2",
            A4: "= 2 * 3 / 4",
            A5: "= (2 * 3) / 4",
            A6: "= 2 * (3 / 4)",
        });

        expectValue("A1", 0, ValueType.Number, 1 * 2);
        expectValue("A2", 0, ValueType.Number, 1 / 2);
        expectValue("A3", 0, ValueType.Number, 1 % 2);
        expectValue("A4", 0, ValueType.Number, (2 * 3) / 4);
        expectValue("A5", 0, ValueType.Number, (2 * 3) / 4);
        expectValue("A6", 0, ValueType.Number, 2 * (3 / 4));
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

    // unary expressions

    it("should evaluate unary expressions", () => {
        initAndRun({
            A1: "= -12",
            A2: "= !TRUE",
            A3: "= !FALSE",

            A4: "= -A1",
            A5: "= !A2",
            A6: "= !A3",
        });

        expectValue("A1", 0, ValueType.Number, -12);
        expectValue("A2", 0, ValueType.Boolean, false);
        expectValue("A3", 0, ValueType.Boolean, true);

        expectValue("A4", 0, ValueType.Number, 12);
        expectValue("A5", 0, ValueType.Boolean, true);
        expectValue("A6", 0, ValueType.Boolean, false);
    });

    // relational expressions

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

    // time-aware calculations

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

    // constant cells

    it("should correctly evaluate a constant cell", () => {
        initAndRun(
            {
                A1: "= 1",
            },
            10,
        );

        expect(Engine.getStateMap().get("A1")).toBe(CellState.Constant);
        expect(getValues("A1")?.size).toBe(2);
    });

    // stateless cells

    it("should correctly evaluate a stateless cell", () => {
        initAndRun(
            {
                A1: "= 1 => A1[-1] + 1",
                A2: "= A1 + 5",
            },
            10,
        );

        expect(Engine.getStateMap().get("A2")).toBe(CellState.Stateless);
        expect(getValues("A2")?.size).toBe(1);
    });

    // stateful cells

    it("should correctly evaluate a stateful cell", () => {
        initAndRun(
            {
                A1: "= 1 => A1[-1] + 1",
            },
            10,
        );

        expect(Engine.getStateMap().get("A1")).toBe(CellState.Stateful);
        expect(getValues("A1")?.size).toBe(10);
    });

    // constant, stateless, stateful cells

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

        expect(Engine.getStateMap().get("A1")).toBe(CellState.Constant);
        expect(getValues("A1")?.size).toBe(2);

        expect(Engine.getStateMap().get("A2")).toBe(CellState.Stateless);
        expect(getValues("A2")?.size).toBe(1);

        expect(Engine.getStateMap().get("A3")).toBe(CellState.Stateful);
        expect(getValues("A3")?.size).toBe(10);
    });

    // errors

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

    it("should throw error on topological sorting cycle", () => {
        initAndRun(
            {
                A1: "= A2",
                A2: "= A1",
            },
            10,
        );

        expectError("A1", 0, "Cycle detected in the dependency graph");
    });

    it("should NOT throw error on topological sorting cycle with different time steps", () => {
        initAndRun(
            {
                A1: "= A2",
                A2: "= A1[-1]",
            },
            10,
        );

        expectValue("A1", 0, ValueType.Number, 0);
    });
});
