import { DEFAULT_SHEET } from "@/core/constants";
import { ValueType } from "@/core/spreadsheet-engine/runtime";
import {
    ADDITIVE_BINARY_EXPRESSIONS,
    BINARY_EXPRESSIONS,
    BOOLEAN_LITERALS,
    MULTIPLICATIVE_BINARY_EXPRESSIONS,
    NULL_LITERALS,
    NUMERIC_LITERALS,
    RELATIONAL_EXPRESSIONS,
    STRING_LITERALS,
    UNARY_EXPRESSIONS,
} from "./runtime.fixtures";
import { useRuntime } from "./runtime.utils";

describe("Runtime", () => {
    const { reset, initAndRun, expectValue, expectError } = useRuntime();

    beforeEach(() => {
        reset();
    });

    it.each(NUMERIC_LITERALS)(
        'should evaluate numeric literal "$formula"',
        ({ formula, result }) => {
            initAndRun({
                A1: formula,
            });

            expectValue("A1", 0, result.type, result.value);
        },
    );

    it.each(BOOLEAN_LITERALS)(
        'should evaluate boolean literal "$formula"',
        ({ formula, result }) => {
            initAndRun({
                A1: formula,
            });

            expectValue("A1", 0, result.type, result.value);
        },
    );

    it.each(STRING_LITERALS)(
        'should evaluate string literal "$formula"',
        ({ formula, result }) => {
            initAndRun({
                A1: formula,
            });

            expectValue("A1", 0, result.type, result.value);
        },
    );

    it.each(NULL_LITERALS)(
        'should evaluate null literal "$formula"',
        ({ formula, result }) => {
            initAndRun({
                A1: formula,
            });

            expectValue("A1", 0, result.type, result.value);
        },
    );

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

    it.each(ADDITIVE_BINARY_EXPRESSIONS)(
        'should evaluate additive binary expression "$formula"',
        ({ formula, result }) => {
            initAndRun({
                A1: formula,
            });
            expectValue("A1", 0, result.type, result.value);
        },
    );

    it.each(MULTIPLICATIVE_BINARY_EXPRESSIONS)(
        'should evaluate multiplicative binary expression "$formula"',
        ({ formula, result }) => {
            initAndRun({
                A1: formula,
            });
            expectValue("A1", 0, result.type, result.value);
        },
    );

    it.each(BINARY_EXPRESSIONS)(
        'should evaluate binary expression "$formula"',
        ({ formula, result }) => {
            initAndRun({
                A1: formula,
            });
            expectValue("A1", 0, result.type, result.value);
        },
    );

    it.each(UNARY_EXPRESSIONS)(
        'should evaluate unary expression "$formula"',
        ({ formula, result }) => {
            initAndRun({
                A1: formula,
            });
            expectValue("A1", 0, result.type, result.value);
        },
    );

    it.each(RELATIONAL_EXPRESSIONS)(
        'should evaluate relational expression "$formula"',
        ({ formula, result }) => {
            initAndRun({
                A1: formula,
            });
            expectValue("A1", 0, result.type, result.value);
        },
    );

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

    it("should throw error on cell referencing itself in the same time step", () => {
        initAndRun(
            {
                A1: "= A1 + 1",
            },
            10,
        );

        expectError(
            "A1",
            0,
            `Cycle detected at ${DEFAULT_SHEET}!A1 → ${DEFAULT_SHEET}!A1`,
        );
    });
});
