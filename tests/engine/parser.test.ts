import {
    BinaryExpression,
    BooleanLiteral,
    CallExpression,
    CellLiteral,
    CellRangeLiteral,
    CellReference,
    Expression,
    Identifier,
    NodeType,
    NullLiteral,
    NumericLiteral,
    Parser,
    RelationalExpression,
    StringLiteral,
    TimeReference,
    UnaryExpression,
} from "@/engine/parser";
import { Aliases } from "@/hooks/useAliases";
import { Lambdas } from "@/hooks/useLambdas";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";

describe("Parser", () => {
    // numeric literals

    it("should parse numeric literals", () => {
        expectParse("12", NUMERIC_LITERAL(12));
        expectParse("20.5", NUMERIC_LITERAL(20.5));
        expectParse("5.682", NUMERIC_LITERAL(5.682));

        expectParse("-12", UNARY_EXPRESSION("-", NUMERIC_LITERAL(12)));
        expectParse("-20.5", UNARY_EXPRESSION("-", NUMERIC_LITERAL(20.5)));
        expectParse("-5.682", UNARY_EXPRESSION("-", NUMERIC_LITERAL(5.682)));
    });

    // boolean literals

    it("should parse boolean literals", () => {
        expectParse("TRUE", BOOLEAN_LITERAL(true));
        expectParse("FALSE", BOOLEAN_LITERAL(false));

        expectParse("!TRUE", UNARY_EXPRESSION("!", BOOLEAN_LITERAL(true)));
        expectParse("!FALSE", UNARY_EXPRESSION("!", BOOLEAN_LITERAL(false)));
    });

    // string literals

    it("should parse string literals", () => {
        expectParse('"Hello, world!"', STRING_LITERAL("Hello, world!"));
        expectParse('"12"', STRING_LITERAL("12"));
        expectParse('"20.5"', STRING_LITERAL("20.5"));
        expectParse('"TRUE"', STRING_LITERAL("TRUE"));
        expectParse('"FALSE"', STRING_LITERAL("FALSE"));
    });

    // null literals

    it("should parse null literal", () => {
        expectParse("NULL", NULL_LITERAL());
        expectParse("null", NULL_LITERAL());
        expectParse("Null", NULL_LITERAL());
    });

    // identifiers

    it("should parse identifiers", () => {
        expectParse(
            "HELLO",
            CELL_LITERAL(CELL_REFERENCE("A2")),
            new Map([["HELLO", "A2"]]),
        );
    });

    // cell literals

    it("should parse cell literals", () => {
        expectParse("A2", CELL_LITERAL(CELL_REFERENCE("A2")));

        expectParse(
            "A2[-3]",
            CELL_LITERAL(
                CELL_REFERENCE("A2"),
                TIME_REFERENCE(UNARY_EXPRESSION("-", NUMERIC_LITERAL(3))),
            ),
        );

        expectParse(
            "A2[-2:-5]",
            CELL_LITERAL(
                CELL_REFERENCE("A2"),
                TIME_REFERENCE(
                    UNARY_EXPRESSION("-", NUMERIC_LITERAL(2)),
                    UNARY_EXPRESSION("-", NUMERIC_LITERAL(5)),
                ),
            ),
        );

        expectParse(
            "A2[:-3]",
            CELL_LITERAL(
                CELL_REFERENCE("A2"),
                TIME_REFERENCE(
                    undefined,
                    UNARY_EXPRESSION("-", NUMERIC_LITERAL(3)),
                ),
            ),
        );
    });

    // cell range literals

    it("should parse cell range literals", () => {
        expectParse(
            "A2:B5",
            CELL_RANGE_LITERAL(CELL_REFERENCE("A2"), CELL_REFERENCE("B5")),
        );
        expectParse(
            "A2:B5[-3]",
            CELL_RANGE_LITERAL(
                CELL_REFERENCE("A2"),
                CELL_REFERENCE("B5"),
                TIME_REFERENCE(UNARY_EXPRESSION("-", NUMERIC_LITERAL(3))),
            ),
        );
        expectParse(
            "A2:B5[-2:-5]",
            CELL_RANGE_LITERAL(
                CELL_REFERENCE("A2"),
                CELL_REFERENCE("B5"),
                TIME_REFERENCE(
                    UNARY_EXPRESSION("-", NUMERIC_LITERAL(2)),
                    UNARY_EXPRESSION("-", NUMERIC_LITERAL(5)),
                ),
            ),
        );
        expectParse(
            "A2:B5[:-3]",
            CELL_RANGE_LITERAL(
                CELL_REFERENCE("A2"),
                CELL_REFERENCE("B5"),
                TIME_REFERENCE(
                    undefined,
                    UNARY_EXPRESSION("-", NUMERIC_LITERAL(3)),
                ),
            ),
        );
    });

    // binary expressions

    it("should parse additive binary expressions", () => {
        expectParse(
            "1 + 2",
            BINARY_EXPRESSION("+", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
        );

        expectParse(
            "1 - 2",
            BINARY_EXPRESSION("-", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
        );

        expectParse(
            "1 + 2 - 3",
            BINARY_EXPRESSION(
                "-",
                BINARY_EXPRESSION("+", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
                NUMERIC_LITERAL(3),
            ),
        );

        expectParse(
            "(1 + 2) - 3",
            BINARY_EXPRESSION(
                "-",
                BINARY_EXPRESSION("+", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
                NUMERIC_LITERAL(3),
            ),
        );

        expectParse(
            "1 + (2 - 3)",
            BINARY_EXPRESSION(
                "+",
                NUMERIC_LITERAL(1),
                BINARY_EXPRESSION("-", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
            ),
        );
    });

    it("should parse multiplicative binary expressions", () => {
        expectParse(
            "1 * 2",
            BINARY_EXPRESSION("*", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
        );

        expectParse(
            "1 / 2",
            BINARY_EXPRESSION("/", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
        );

        expectParse(
            "1 % 2",
            BINARY_EXPRESSION("%", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
        );

        expectParse(
            "2 * 3 / 4",
            BINARY_EXPRESSION(
                "/",
                BINARY_EXPRESSION("*", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
                NUMERIC_LITERAL(4),
            ),
        );

        expectParse(
            "(2 * 3) / 4",
            BINARY_EXPRESSION(
                "/",
                BINARY_EXPRESSION("*", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
                NUMERIC_LITERAL(4),
            ),
        );

        expectParse(
            "2 * (3 / 4)",
            BINARY_EXPRESSION(
                "*",
                NUMERIC_LITERAL(2),
                BINARY_EXPRESSION("/", NUMERIC_LITERAL(3), NUMERIC_LITERAL(4)),
            ),
        );
    });

    it("should parse binary expressions", () => {
        expectParse(
            "1 + 2 * 3",
            BINARY_EXPRESSION(
                "+",
                NUMERIC_LITERAL(1),
                BINARY_EXPRESSION("*", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
            ),
        );

        expectParse(
            "(1 + 2) * 3",
            BINARY_EXPRESSION(
                "*",
                BINARY_EXPRESSION("+", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
                NUMERIC_LITERAL(3),
            ),
        );

        expectParse(
            "1 + (2 * 3)",
            BINARY_EXPRESSION(
                "+",
                NUMERIC_LITERAL(1),
                BINARY_EXPRESSION("*", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
            ),
        );

        expectParse(
            "1 - 2 / 3",
            BINARY_EXPRESSION(
                "-",
                NUMERIC_LITERAL(1),
                BINARY_EXPRESSION("/", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
            ),
        );

        expectParse(
            "(1 - 2) / 3",
            BINARY_EXPRESSION(
                "/",
                BINARY_EXPRESSION("-", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
                NUMERIC_LITERAL(3),
            ),
        );

        expectParse(
            "1 - (2 / 3)",
            BINARY_EXPRESSION(
                "-",
                NUMERIC_LITERAL(1),
                BINARY_EXPRESSION("/", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
            ),
        );

        expectParse(
            "1 + 2 % 3",
            BINARY_EXPRESSION(
                "+",
                NUMERIC_LITERAL(1),
                BINARY_EXPRESSION("%", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
            ),
        );

        expectParse(
            "(1 + 2) % 3",
            BINARY_EXPRESSION(
                "%",
                BINARY_EXPRESSION("+", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
                NUMERIC_LITERAL(3),
            ),
        );

        expectParse(
            "1 + (2 % 3)",
            BINARY_EXPRESSION(
                "+",
                NUMERIC_LITERAL(1),
                BINARY_EXPRESSION("%", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
            ),
        );
    });

    // relational expression

    it("should parse relational expressions", () => {
        expectParse(
            "1 == 2",
            RELATIONAL_EXPRESSION("==", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
        );
        expectParse(
            "1 != 2",
            RELATIONAL_EXPRESSION("!=", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
        );
        expectParse(
            "1 > 2",
            RELATIONAL_EXPRESSION(">", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
        );
        expectParse(
            "1 < 2",
            RELATIONAL_EXPRESSION("<", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
        );
        expectParse(
            "1 >= 2",
            RELATIONAL_EXPRESSION(">=", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
        );
        expectParse(
            "1 <= 2",
            RELATIONAL_EXPRESSION("<=", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
        );
    });

    // call expression

    it("should parse call expressions", () => {
        expectParse("RAND()", CALL_EXPRESSION("RAND", []));

        expectParse(
            "RANDBETWEEN(2, 5)",
            CALL_EXPRESSION("RANDBETWEEN", [
                NUMERIC_LITERAL(2),
                NUMERIC_LITERAL(5),
            ]),
        );

        expectParse(
            "ABS(-12.5)",
            CALL_EXPRESSION("ABS", [
                UNARY_EXPRESSION("-", NUMERIC_LITERAL(12.5)),
            ]),
        );

        expectParse(
            "POWER(B2, 3)",
            CALL_EXPRESSION("POWER", [
                CELL_LITERAL(CELL_REFERENCE("B2")),
                NUMERIC_LITERAL(3),
            ]),
        );

        expectParse(
            "SUM(A1:B2)",
            CALL_EXPRESSION("SUM", [
                CELL_RANGE_LITERAL(CELL_REFERENCE("A1"), CELL_REFERENCE("B2")),
            ]),
        );

        expectParse(
            "POWER(ABS(-12.5), 3)",
            CALL_EXPRESSION("POWER", [
                CALL_EXPRESSION("ABS", [
                    UNARY_EXPRESSION("-", NUMERIC_LITERAL(12.5)),
                ]),
                NUMERIC_LITERAL(3),
            ]),
        );
    });

    it("should parse lambda call expressions", () => {
        expectParse(
            "POWTWO(3)",
            BINARY_EXPRESSION("*", NUMERIC_LITERAL(3), NUMERIC_LITERAL(3)),
            new Map(),
            new Map([
                [
                    "POWTWO",
                    { identifier: "POWTWO", args: ["x"], body: "x * x" },
                ],
            ]),
        );

        expectParse(
            "POWTHREE(3)",
            BINARY_EXPRESSION(
                "*",
                BINARY_EXPRESSION("*", NUMERIC_LITERAL(3), NUMERIC_LITERAL(3)),
                NUMERIC_LITERAL(3),
            ),
            new Map(),
            new Map([
                [
                    "POWTHREE",
                    { identifier: "POWTHREE", args: ["x"], body: "x * x * x" },
                ],
            ]),
        );
    });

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

    // utilities

    const expectParse = (
        formula: string,
        expression: Expression,
        aliases?: Aliases,
        lambdas?: Lambdas,
    ) => {
        const parser = new Parser(aliases, lambdas);
        const { expression: actualExpression } = parser.parse(formula);
        expect(actualExpression).toEqual(expression);
    };

    const NUMERIC_LITERAL = (value: number): NumericLiteral => {
        return {
            type: NodeType.NumericLiteral,
            value,
        };
    };

    const BOOLEAN_LITERAL = (value: boolean): BooleanLiteral => {
        return {
            type: NodeType.BooleanLiteral,
            value,
        };
    };

    const STRING_LITERAL = (value: string): StringLiteral => {
        return {
            type: NodeType.StringLiteral,
            value,
        };
    };

    const NULL_LITERAL = (): NullLiteral => {
        return {
            type: NodeType.NullLiteral,
            value: null,
        };
    };

    const IDENTIFIER = (value: string): Identifier => {
        return {
            type: NodeType.Identifier,
            value,
        };
    };

    const CELL_LITERAL = (
        value: CellReference,
        time?: TimeReference,
    ): CellLiteral => {
        return {
            type: NodeType.CellLiteral,
            value,
            time,
        };
    };

    const CELL_RANGE_LITERAL = (
        left: CellReference,
        right: CellReference,
        time?: TimeReference,
    ): CellRangeLiteral => {
        return {
            type: NodeType.CellRangeLiteral,
            left,
            right,
            time,
        };
    };

    const CELL_REFERENCE = (id: CellId): CellReference => {
        return {
            id,
            coords: SpreadsheetUtils.parseCellLiteral(id)!,
        };
    };

    const TIME_REFERENCE = (
        start?: Expression,
        end?: Expression,
    ): TimeReference => {
        return {
            start,
            end,
        };
    };

    const BINARY_EXPRESSION = (
        operator: string,
        left: Expression,
        right: Expression,
    ): BinaryExpression => {
        return {
            type: NodeType.BinaryExpression,
            left,
            right,
            operator,
        };
    };

    const UNARY_EXPRESSION = (
        operator: string,
        value: Expression,
    ): UnaryExpression => {
        return {
            type: NodeType.UnaryExpression,
            operator,
            value,
        };
    };

    const RELATIONAL_EXPRESSION = (
        operator: string,
        left: Expression,
        right: Expression,
    ): RelationalExpression => {
        return {
            type: NodeType.RelationalExpression,
            left,
            right,
            operator,
        };
    };

    const CALL_EXPRESSION = (
        identifier: string,
        args: Expression[],
    ): CallExpression => {
        return {
            type: NodeType.CallExpression,
            identifier,
            args,
        };
    };
});
