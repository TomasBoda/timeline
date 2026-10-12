import { DEFAULT_SHEET, GENERIC_CELL } from "@/core/constants";
import { SpreadsheetData } from "@/core/data";
import { ProjectUtils } from "@/core/project";
import { TokenType } from "@/core/spreadsheet-engine/lexer";
import { Lexer } from "@/core/spreadsheet-engine/lexer";
import { Parser } from "@/core/spreadsheet-engine/parser";
import { ValueType } from "@/core/spreadsheet-engine/runtime";
import { SpreadsheetUtils } from "@/core/utils";
import {
    BINARY_EXPRESSION,
    CALL_EXPRESSION,
    CELL_LITERAL,
    CELL_RANGE_LITERAL,
    CELL_REFERENCE,
    NUMERIC_LITERAL,
    TIME_REFERENCE,
    UNARY_EXPRESSION,
} from "./parser/parser.utils";
import { useRuntime } from "./runtime/runtime.utils";

const SHEETS = [DEFAULT_SHEET, "Sheet 2", "Data"];

describe("Sheets", () => {
    describe("Lexer", () => {
        const tokenize = (formula: string) =>
            new Lexer()
                .tokenize(formula)
                .map(({ type, value }) => [type, value]);

        it("should tokenize quoted sheet reference", () => {
            expect(tokenize('"Sheet 2"!A1')).toEqual([
                [TokenType.Sheet, "Sheet 2"],
                [TokenType.CellLiteral, "A1"],
                [TokenType.EOF, "EOF"],
            ]);
        });

        it("should tokenize unquoted sheet reference and keep its casing", () => {
            expect(tokenize("Data!b2")).toEqual([
                [TokenType.Sheet, "Data"],
                [TokenType.CellLiteral, "B2"],
                [TokenType.EOF, "EOF"],
            ]);
        });

        it("should not confuse '!=' with a sheet reference", () => {
            expect(tokenize('A1!=B1 + "a"!="b"')).toEqual([
                [TokenType.CellLiteral, "A1"],
                [TokenType.RelOp, "!="],
                [TokenType.CellLiteral, "B1"],
                [TokenType.BinOp, "+"],
                [TokenType.String, "a"],
                [TokenType.RelOp, "!="],
                [TokenType.String, "b"],
                [TokenType.EOF, "EOF"],
            ]);
        });
    });

    describe("Parser", () => {
        it("should resolve references without sheet prefix to the current sheet", () => {
            const parser = new Parser(undefined, undefined, "Sheet 2", SHEETS);
            const result = parser.parse("A1 + 1");

            expect(result.expression).toEqual(
                BINARY_EXPRESSION(
                    "+",
                    CELL_LITERAL(CELL_REFERENCE("A1", "Sheet 2")),
                    NUMERIC_LITERAL(1),
                ),
            );
            expect([...result.currDependencies]).toEqual(["Sheet 2!A1"]);
        });

        it("should parse sheet-qualified cell and range references", () => {
            const parser = new Parser(
                undefined,
                undefined,
                DEFAULT_SHEET,
                SHEETS,
            );
            const result = parser.parse(
                '"Sheet 2"!A1[-1] + SUM(Data!A1:A2[-1:-3])',
            );

            expect(result.expression).toEqual(
                BINARY_EXPRESSION(
                    "+",
                    CELL_LITERAL(
                        CELL_REFERENCE("A1", "Sheet 2"),
                        TIME_REFERENCE(
                            UNARY_EXPRESSION("-", NUMERIC_LITERAL(1)),
                        ),
                    ),
                    CALL_EXPRESSION("SUM", [
                        CELL_RANGE_LITERAL(
                            CELL_REFERENCE("A1", "Data"),
                            CELL_REFERENCE("A2", "Data"),
                            TIME_REFERENCE(
                                UNARY_EXPRESSION("-", NUMERIC_LITERAL(1)),
                                UNARY_EXPRESSION("-", NUMERIC_LITERAL(3)),
                            ),
                        ),
                    ]),
                ),
            );
            expect([...result.prevDependencies].sort()).toEqual([
                "Data!A1",
                "Data!A2",
                "Sheet 2!A1",
            ]);
            expect(result.currDependencies.size).toBe(0);
        });

        it("should resolve sheet names case-insensitively", () => {
            const parser = new Parser(
                undefined,
                undefined,
                DEFAULT_SHEET,
                SHEETS,
            );
            const result = parser.parse('"sheet 2"!A1');
            expect([...result.currDependencies]).toEqual(["Sheet 2!A1"]);
        });

        it("should throw error on unknown sheet", () => {
            const parser = new Parser(
                undefined,
                undefined,
                DEFAULT_SHEET,
                SHEETS,
            );
            expect(() => parser.parse('"Missing"!A1')).toThrow(
                "Unknown sheet 'Missing'",
            );
        });

        it("should throw error on range spanning multiple sheets", () => {
            const parser = new Parser(
                undefined,
                undefined,
                DEFAULT_SHEET,
                SHEETS,
            );
            expect(() => parser.parse('A1:"Data"!B2')).toThrow(
                "Cell range must be within a single sheet",
            );
        });

        it("should resolve aliases pointing to other sheets", () => {
            const aliases = new Map([["SPEED", "Data!B3" as const]]);
            const parser = new Parser(
                aliases,
                undefined,
                DEFAULT_SHEET,
                SHEETS,
            );
            const result = parser.parse("SPEED * 2");
            expect([...result.currDependencies]).toEqual(["Data!B3"]);
        });

        it("should keep the sheet of arguments passed to lambdas", () => {
            const lambdas = new Map([
                [
                    "DOUBLE",
                    { identifier: "DOUBLE", args: ["x"], body: "x * 2" },
                ],
            ]);
            const parser = new Parser(
                undefined,
                lambdas,
                DEFAULT_SHEET,
                SHEETS,
            );
            const result = parser.parse('DOUBLE("Data"!A1[-1])');
            expect([...result.prevDependencies]).toEqual(["Data!A1"]);
        });
    });

    describe("Runtime", () => {
        const { reset, initAndRun, expectValue, expectError } = useRuntime();

        beforeEach(() => {
            reset();
        });

        it("should keep cells with the same ID in different sheets independent", () => {
            initAndRun(
                {
                    [`${DEFAULT_SHEET}!A1`]: "= 1",
                    "Sheet 2!A1": "= 2",
                    [`${DEFAULT_SHEET}!B1`]: '= A1 + "Sheet 2"!A1',
                    "Sheet 2!B1": `= A1 * 10 + "${DEFAULT_SHEET}"!A1`,
                },
                1,
                undefined,
                SHEETS,
            );

            expectValue(`${DEFAULT_SHEET}!B1`, 0, ValueType.Number, 3);
            expectValue("Sheet 2!B1", 0, ValueType.Number, 21);
        });

        it("should evaluate time references across sheets", () => {
            const values: number[] = [];

            const { getValue } = useRuntime();

            initAndRun(
                {
                    "Data!A1": "= 0 => Data!A1[-1] + 1",
                    [`${DEFAULT_SHEET}!A1`]: '= 0 => "Data"!A1[-1] * 10',
                },
                5,
                (step) => {
                    values.push(
                        getValue(`${DEFAULT_SHEET}!A1`, step)?.value as number,
                    );
                },
                SHEETS,
            );

            expectValue("Data!A1", 4, ValueType.Number, 4);
            expectValue(`${DEFAULT_SHEET}!A1`, 4, ValueType.Number, 30);
        });

        it("should evaluate ranges on other sheets", () => {
            initAndRun(
                {
                    "Data!A1": "= 1",
                    "Data!A2": "= 2",
                    "Data!A3": "= 3",
                    [`${DEFAULT_SHEET}!A1`]: "= 100",
                    [`${DEFAULT_SHEET}!B1`]: '= SUM("Data"!A1:A3)',
                },
                1,
                undefined,
                SHEETS,
            );

            expectValue(`${DEFAULT_SHEET}!B1`, 0, ValueType.Number, 6);
        });

        it("should detect cycles across sheets", () => {
            initAndRun(
                {
                    [`${DEFAULT_SHEET}!A1`]: "= Data!A1 + 1",
                    "Data!A1": `= "${DEFAULT_SHEET}"!A1 + 1`,
                },
                1,
                undefined,
                SHEETS,
            );

            expectError(`${DEFAULT_SHEET}!A1`, 0);
            expectError("Data!A1", 0);
        });

        it("should return error on unknown sheet", () => {
            initAndRun(
                { [`${DEFAULT_SHEET}!A1`]: '= "Missing"!A1' },
                1,
                undefined,
                SHEETS,
            );

            expectError(`${DEFAULT_SHEET}!A1`, 0, "Unknown sheet 'Missing'");
        });
    });

    describe("Utils", () => {
        it("should split and build sheet-qualified cell IDs", () => {
            expect(SpreadsheetUtils.toSheetCellId("Sheet 2", "A1")).toBe(
                "Sheet 2!A1",
            );
            expect(SpreadsheetUtils.parseSheetCellId("Sheet 2!B12")).toEqual({
                sheet: "Sheet 2",
                cellId: "B12",
            });
            expect(SpreadsheetUtils.parseSheetCellId("B12")).toEqual({
                sheet: undefined,
                cellId: "B12",
            });
            expect(SpreadsheetUtils.cellIdToCoords("Sheet 2!B12")).toEqual({
                ri: 11,
                ci: 1,
            });
        });

        it("should return sheet-qualified references of a formula", () => {
            expect(
                SpreadsheetUtils.getCellReferences(
                    '= A1 + "data"!B2:C3 + Sheet_3!$D$4 + "A5 text"',
                    DEFAULT_SHEET,
                    SHEETS,
                ),
            ).toEqual([`${DEFAULT_SHEET}!A1`, "Data!B2:C3", "Sheet_3!D4"]);
        });

        it("should shift references but keep sheet prefixes and strings", () => {
            expect(
                SpreadsheetUtils.shiftFormula(
                    '= A1 + "Q1 Data"!B2:C3 + $D$4 + "A1" + A1!=B1',
                    1,
                    2,
                ),
            ).toBe('= B3 + "Q1 Data"!C4:D5 + $D$4 + "A1" + B3!=C3');
        });

        it("should rename sheet references in a formula", () => {
            expect(
                SpreadsheetUtils.renameSheetInFormula(
                    '= "sheet 2"!A1 + Sheet!A1 + A1 + "Sheet 2"',
                    "Sheet 2",
                    "Inputs",
                ),
            ).toBe('= "Inputs"!A1 + Sheet!A1 + A1 + "Sheet 2"');
        });

        it("should validate sheet names", () => {
            expect(
                SpreadsheetUtils.validateSheetName("New", SHEETS),
            ).toBeUndefined();
            expect(SpreadsheetUtils.validateSheetName("  ", SHEETS)).toBe(
                "Sheet name cannot be empty",
            );
            expect(SpreadsheetUtils.validateSheetName("data", SHEETS)).toBe(
                "Sheet 'Data' already exists",
            );
            expect(
                SpreadsheetUtils.validateSheetName("data", SHEETS, "Data"),
            ).toBeUndefined();
            expect(SpreadsheetUtils.validateSheetName('a"b', SHEETS)).toBe(
                "Sheet name cannot contain '\"' or '!'",
            );
        });
    });

    describe("SpreadsheetData", () => {
        beforeEach(() => {
            SpreadsheetData.reset();
        });

        it("should start with the default sheet", () => {
            expect(SpreadsheetData.getSheets()).toEqual([DEFAULT_SHEET]);
        });

        it("should rename a sheet, its cells and references to it", () => {
            SpreadsheetData.addSheet("Sheet 2");
            SpreadsheetData.update("Sheet 2!A1", { formula: "= 1" });
            SpreadsheetData.update(`${DEFAULT_SHEET}!A1`, {
                formula: '= "Sheet 2"!A1 + 1',
            });
            SpreadsheetData.update(`${DEFAULT_SHEET}!A2`, {
                formula: "Sheet 2!A1",
            });

            SpreadsheetData.renameSheet("Sheet 2", "Inputs");

            expect(SpreadsheetData.getSheets()).toEqual([
                DEFAULT_SHEET,
                "Inputs",
            ]);
            expect(SpreadsheetData.get("Inputs!A1").formula).toBe("= 1");
            expect(SpreadsheetData.getData()["Sheet 2!A1"]).toBeUndefined();
            expect(SpreadsheetData.get(`${DEFAULT_SHEET}!A1`).formula).toBe(
                '= "Inputs"!A1 + 1',
            );
            // plain text cells are not formulas and are kept untouched
            expect(SpreadsheetData.get(`${DEFAULT_SHEET}!A2`).formula).toBe(
                "Sheet 2!A1",
            );
        });

        it("should remove a sheet together with its cells", () => {
            SpreadsheetData.addSheet("Sheet 2");
            SpreadsheetData.update("Sheet 2!A1", { formula: "= 1" });
            SpreadsheetData.update(`${DEFAULT_SHEET}!A1`, { formula: "= 2" });

            SpreadsheetData.removeSheet("Sheet 2");

            expect(SpreadsheetData.getSheets()).toEqual([DEFAULT_SHEET]);
            expect(Object.keys(SpreadsheetData.getData())).toEqual([
                `${DEFAULT_SHEET}!A1`,
            ]);
        });
    });

    describe("Project", () => {
        it("should migrate legacy single-sheet projects into the default sheet", () => {
            const project = ProjectUtils.normalize({
                data: {
                    A1: { ...GENERIC_CELL, formula: "= 1" },
                } as any,
                config: {
                    aliases: { SPEED: "A1" } as any,
                    pinnedCell: "B2" as any,
                    graphs: [
                        {
                            id: "graph",
                            cellId: "C3",
                            title: "Graph",
                            startCell: "D1",
                            endCell: "E5",
                        } as any,
                    ],
                },
            });

            expect(project.config.sheets).toEqual([DEFAULT_SHEET]);
            expect(Object.keys(project.data)).toEqual([`${DEFAULT_SHEET}!A1`]);
            expect(project.config.aliases).toEqual({
                SPEED: `${DEFAULT_SHEET}!A1`,
            });
            expect(project.config.pinnedCell).toBe(`${DEFAULT_SHEET}!B2`);
            expect(project.config.graphs?.[0]).toMatchObject({
                cellId: `${DEFAULT_SHEET}!C3`,
                sheet: DEFAULT_SHEET,
            });
        });

        it("should keep multi-sheet projects untouched", () => {
            const project = ProjectUtils.normalize({
                data: {
                    "Data!A1": { ...GENERIC_CELL, formula: "= 1" },
                },
                config: { sheets: [DEFAULT_SHEET, "Data", "Empty"] },
            });

            expect(project.config.sheets).toEqual([
                DEFAULT_SHEET,
                "Data",
                "Empty",
            ]);
            expect(Object.keys(project.data)).toEqual(["Data!A1"]);
        });
    });
});
