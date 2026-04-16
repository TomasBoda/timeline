import { Parser } from "@/core/spreadsheet-engine/parser";
import {
    ADDITIVE_BINARY_EXPRESSIONS,
    BINARY_EXPRESSIONS,
    BOOLEAN_LITERALS,
    CALL_EXPRESSIONS,
    CELL_LITERALS,
    CELL_RANGE_LITERALS,
    IDENTIFIERS,
    LAMBDA_CALL_EXPRESSIONS,
    MULTIPLICATIVE_BINARY_EXPRESSIONS,
    NULL_LITERALS,
    NUMERIC_LITERALS,
    RELATIONAL_EXPRESSIONS,
    STRING_LITERALS,
} from "./parser.fixtures";
import { expectParse } from "./parser.utils";

describe("Parser", () => {
    it.each(NUMERIC_LITERALS)(
        'should parse numeric literal "$formula"',
        ({ formula, result }) => {
            expectParse(formula, result);
        },
    );

    it.each(BOOLEAN_LITERALS)(
        'should parse boolean literal "$formula"',
        ({ formula, result }) => {
            expectParse(formula, result);
        },
    );

    it.each(STRING_LITERALS)(
        'should parse string literal "$formula"',
        ({ formula, result }) => {
            expectParse(formula, result);
        },
    );

    it.each(NULL_LITERALS)(
        'should parse null literal "$formula"',
        ({ formula, result }) => {
            expectParse(formula, result);
        },
    );

    it.each(IDENTIFIERS)(
        'should parse identifier "$formula"',
        ({ formula, result, aliases }) => {
            expectParse(formula, result, aliases);
        },
    );

    it.each(CELL_LITERALS)(
        'should parse cell literal "$formula"',
        ({ formula, result }) => {
            expectParse(formula, result);
        },
    );

    it.each(CELL_RANGE_LITERALS)(
        'should parse cell range literal "$formula"',
        ({ formula, result }) => {
            expectParse(formula, result);
        },
    );

    it.each(ADDITIVE_BINARY_EXPRESSIONS)(
        'should parse additive binary expression "$formula"',
        ({ formula, result }) => {
            expectParse(formula, result);
        },
    );

    it.each(MULTIPLICATIVE_BINARY_EXPRESSIONS)(
        'should parse multiplicative binary expression "$formula"',
        ({ formula, result }) => {
            expectParse(formula, result);
        },
    );

    it.each(BINARY_EXPRESSIONS)(
        'should parse binary expression "$formula"',
        ({ formula, result }) => {
            expectParse(formula, result);
        },
    );

    it.each(RELATIONAL_EXPRESSIONS)(
        'should parse relational expression "$formula"',
        ({ formula, result }) => {
            expectParse(formula, result);
        },
    );

    it.each(CALL_EXPRESSIONS)(
        'should parse call expression "$formula"',
        ({ formula, result }) => {
            expectParse(formula, result);
        },
    );

    it.each(LAMBDA_CALL_EXPRESSIONS)(
        'should parse lambda call expression "$formula"',
        ({ formula, result, aliases, lambdas }) => {
            expectParse(formula, result, aliases, lambdas);
        },
    );

    // errors

    it("should throw error on unknown alias", () => {
        const parser = new Parser();
        expect(() => parser.parse("HELLO")).toThrow("Unknown alias 'HELLO'");
    });

    it("should throw error on invalid number of lambda arguments", () => {
        const parser = new Parser(
            new Map(),
            new Map([
                [
                    "POWTWO",
                    { identifier: "POWTWO", args: ["x"], body: "x * x" },
                ],
            ]),
        );

        expect(() => parser.parse("POWTWO()")).toThrow(
            "Invalid number of arguments for lambda 'POWTWO'",
        );

        expect(() => parser.parse("POWTWO(3, 3)")).toThrow(
            "Invalid number of arguments for lambda 'POWTWO'",
        );
    });

    it("should throw error on invalid cell range", () => {
        const parser = new Parser();

        expect(() => parser.parse("B5:A2")).toThrow(
            "Invalid order of cells in cell range",
        );

        expect(() => parser.parse("A5:A3")).toThrow(
            "Invalid order of cells in cell range",
        );

        expect(() => parser.parse("C3:A3")).toThrow(
            "Invalid order of cells in cell range",
        );
    });
});
