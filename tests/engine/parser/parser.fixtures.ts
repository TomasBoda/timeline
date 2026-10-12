import { DEFAULT_SHEET } from "@/core/constants";
import {
    BINARY_EXPRESSION,
    BOOLEAN_LITERAL,
    CALL_EXPRESSION,
    CELL_LITERAL,
    CELL_RANGE_LITERAL,
    CELL_REFERENCE,
    NULL_LITERAL,
    NUMERIC_LITERAL,
    RELATIONAL_EXPRESSION,
    STRING_LITERAL,
    TIME_REFERENCE,
    UNARY_EXPRESSION,
} from "./parser.utils";

export const NUMERIC_LITERALS = [
    {
        formula: "12",
        result: NUMERIC_LITERAL(12),
    },
    {
        formula: "20.5",
        result: NUMERIC_LITERAL(20.5),
    },
    {
        formula: "5.682",
        result: NUMERIC_LITERAL(5.682),
    },
    {
        formula: "-12",
        result: UNARY_EXPRESSION("-", NUMERIC_LITERAL(12)),
    },
    {
        formula: "-20.5",
        result: UNARY_EXPRESSION("-", NUMERIC_LITERAL(20.5)),
    },
    {
        formula: "-5.682",
        result: UNARY_EXPRESSION("-", NUMERIC_LITERAL(5.682)),
    },
];

export const BOOLEAN_LITERALS = [
    {
        formula: "TRUE",
        result: BOOLEAN_LITERAL(true),
    },
    {
        formula: "FALSE",
        result: BOOLEAN_LITERAL(false),
    },
    {
        formula: "!TRUE",
        result: UNARY_EXPRESSION("!", BOOLEAN_LITERAL(true)),
    },
    {
        formula: "!FALSE",
        result: UNARY_EXPRESSION("!", BOOLEAN_LITERAL(false)),
    },
];

export const STRING_LITERALS = [
    {
        formula: '"Hello, world!"',
        result: STRING_LITERAL("Hello, world!"),
    },
    {
        formula: '"12"',
        result: STRING_LITERAL("12"),
    },
    {
        formula: '"20.5"',
        result: STRING_LITERAL("20.5"),
    },
    {
        formula: '"TRUE"',
        result: STRING_LITERAL("TRUE"),
    },
    {
        formula: '"FALSE"',
        result: STRING_LITERAL("FALSE"),
    },
];

export const NULL_LITERALS = [
    {
        formula: "NULL",
        result: NULL_LITERAL(),
    },
    {
        formula: "null",
        result: NULL_LITERAL(),
    },
    {
        formula: "Null",
        result: NULL_LITERAL(),
    },
];

export const IDENTIFIERS = [
    {
        formula: "HELLO",
        result: CELL_LITERAL(CELL_REFERENCE("A2")),
        aliases: new Map([["HELLO", `${DEFAULT_SHEET}!A2` as const]]),
    },
];

export const CELL_LITERALS = [
    {
        formula: "A2",
        result: CELL_LITERAL(CELL_REFERENCE("A2")),
    },
    {
        formula: "A2[-3]",
        result: CELL_LITERAL(
            CELL_REFERENCE("A2"),
            TIME_REFERENCE(UNARY_EXPRESSION("-", NUMERIC_LITERAL(3))),
        ),
    },
    {
        formula: "A2[-2:-5]",
        result: CELL_LITERAL(
            CELL_REFERENCE("A2"),
            TIME_REFERENCE(
                UNARY_EXPRESSION("-", NUMERIC_LITERAL(2)),
                UNARY_EXPRESSION("-", NUMERIC_LITERAL(5)),
            ),
        ),
    },
    {
        formula: "A2[:-3]",
        result: CELL_LITERAL(
            CELL_REFERENCE("A2"),
            TIME_REFERENCE(
                undefined,
                UNARY_EXPRESSION("-", NUMERIC_LITERAL(3)),
            ),
        ),
    },
];

export const CELL_RANGE_LITERALS = [
    {
        formula: "A2:B5",
        result: CELL_RANGE_LITERAL(CELL_REFERENCE("A2"), CELL_REFERENCE("B5")),
    },
    {
        formula: "A2:B5[-3]",
        result: CELL_RANGE_LITERAL(
            CELL_REFERENCE("A2"),
            CELL_REFERENCE("B5"),
            TIME_REFERENCE(UNARY_EXPRESSION("-", NUMERIC_LITERAL(3))),
        ),
    },
    {
        formula: "A2:B5[-2:-5]",
        result: CELL_RANGE_LITERAL(
            CELL_REFERENCE("A2"),
            CELL_REFERENCE("B5"),
            TIME_REFERENCE(
                UNARY_EXPRESSION("-", NUMERIC_LITERAL(2)),
                UNARY_EXPRESSION("-", NUMERIC_LITERAL(5)),
            ),
        ),
    },
    {
        formula: "A2:B5[:-3]",
        result: CELL_RANGE_LITERAL(
            CELL_REFERENCE("A2"),
            CELL_REFERENCE("B5"),
            TIME_REFERENCE(
                undefined,
                UNARY_EXPRESSION("-", NUMERIC_LITERAL(3)),
            ),
        ),
    },
];

export const ADDITIVE_BINARY_EXPRESSIONS = [
    {
        formula: "1 + 2",
        result: BINARY_EXPRESSION("+", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
    },
    {
        formula: "1 - 2",
        result: BINARY_EXPRESSION("-", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
    },
    {
        formula: "1 + 2 - 3",
        result: BINARY_EXPRESSION(
            "-",
            BINARY_EXPRESSION("+", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
            NUMERIC_LITERAL(3),
        ),
    },
    {
        formula: "(1 + 2) - 3",
        result: BINARY_EXPRESSION(
            "-",
            BINARY_EXPRESSION("+", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
            NUMERIC_LITERAL(3),
        ),
    },
    {
        formula: "1 + (2 - 3)",
        result: BINARY_EXPRESSION(
            "+",
            NUMERIC_LITERAL(1),
            BINARY_EXPRESSION("-", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
        ),
    },
];

export const MULTIPLICATIVE_BINARY_EXPRESSIONS = [
    {
        formula: "1 * 2",
        result: BINARY_EXPRESSION("*", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
    },
    {
        formula: "1 / 2",
        result: BINARY_EXPRESSION("/", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
    },
    {
        formula: "1 % 2",
        result: BINARY_EXPRESSION("%", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
    },
    {
        formula: "2 * 3 / 4",
        result: BINARY_EXPRESSION(
            "/",
            BINARY_EXPRESSION("*", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
            NUMERIC_LITERAL(4),
        ),
    },
    {
        formula: "(2 * 3) / 4",
        result: BINARY_EXPRESSION(
            "/",
            BINARY_EXPRESSION("*", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
            NUMERIC_LITERAL(4),
        ),
    },
    {
        formula: "2 * (3 / 4)",
        result: BINARY_EXPRESSION(
            "*",
            NUMERIC_LITERAL(2),
            BINARY_EXPRESSION("/", NUMERIC_LITERAL(3), NUMERIC_LITERAL(4)),
        ),
    },
];

export const BINARY_EXPRESSIONS = [
    {
        formula: "1 + 2 * 3",
        result: BINARY_EXPRESSION(
            "+",
            NUMERIC_LITERAL(1),
            BINARY_EXPRESSION("*", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
        ),
    },
    {
        formula: "(1 + 2) * 3",
        result: BINARY_EXPRESSION(
            "*",
            BINARY_EXPRESSION("+", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
            NUMERIC_LITERAL(3),
        ),
    },
    {
        formula: "1 + (2 * 3)",
        result: BINARY_EXPRESSION(
            "+",
            NUMERIC_LITERAL(1),
            BINARY_EXPRESSION("*", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
        ),
    },
    {
        formula: "1 - 2 / 3",
        result: BINARY_EXPRESSION(
            "-",
            NUMERIC_LITERAL(1),
            BINARY_EXPRESSION("/", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
        ),
    },
    {
        formula: "(1 - 2) / 3",
        result: BINARY_EXPRESSION(
            "/",
            BINARY_EXPRESSION("-", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
            NUMERIC_LITERAL(3),
        ),
    },
    {
        formula: "1 - (2 / 3)",
        result: BINARY_EXPRESSION(
            "-",
            NUMERIC_LITERAL(1),
            BINARY_EXPRESSION("/", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
        ),
    },
    {
        formula: "1 + 2 % 3",
        result: BINARY_EXPRESSION(
            "+",
            NUMERIC_LITERAL(1),
            BINARY_EXPRESSION("%", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
        ),
    },
    {
        formula: "(1 + 2) % 3",
        result: BINARY_EXPRESSION(
            "%",
            BINARY_EXPRESSION("+", NUMERIC_LITERAL(1), NUMERIC_LITERAL(2)),
            NUMERIC_LITERAL(3),
        ),
    },
    {
        formula: "1 + (2 % 3)",
        result: BINARY_EXPRESSION(
            "+",
            NUMERIC_LITERAL(1),
            BINARY_EXPRESSION("%", NUMERIC_LITERAL(2), NUMERIC_LITERAL(3)),
        ),
    },
];

export const RELATIONAL_EXPRESSIONS = [
    {
        formula: "1 == 2",
        result: RELATIONAL_EXPRESSION(
            "==",
            NUMERIC_LITERAL(1),
            NUMERIC_LITERAL(2),
        ),
    },
    {
        formula: "1 != 2",
        result: RELATIONAL_EXPRESSION(
            "!=",
            NUMERIC_LITERAL(1),
            NUMERIC_LITERAL(2),
        ),
    },
    {
        formula: "1 > 2",
        result: RELATIONAL_EXPRESSION(
            ">",
            NUMERIC_LITERAL(1),
            NUMERIC_LITERAL(2),
        ),
    },
    {
        formula: "1 < 2",
        result: RELATIONAL_EXPRESSION(
            "<",
            NUMERIC_LITERAL(1),
            NUMERIC_LITERAL(2),
        ),
    },
    {
        formula: "1 >= 2",
        result: RELATIONAL_EXPRESSION(
            ">=",
            NUMERIC_LITERAL(1),
            NUMERIC_LITERAL(2),
        ),
    },
    {
        formula: "1 <= 2",
        result: RELATIONAL_EXPRESSION(
            "<=",
            NUMERIC_LITERAL(1),
            NUMERIC_LITERAL(2),
        ),
    },
];

export const CALL_EXPRESSIONS = [
    {
        formula: "RAND()",
        result: CALL_EXPRESSION("RAND", []),
    },
    {
        formula: "RANDBETWEEN(2, 5)",
        result: CALL_EXPRESSION("RANDBETWEEN", [
            NUMERIC_LITERAL(2),
            NUMERIC_LITERAL(5),
        ]),
    },
    {
        formula: "ABS(-12.5)",
        result: CALL_EXPRESSION("ABS", [
            UNARY_EXPRESSION("-", NUMERIC_LITERAL(12.5)),
        ]),
    },
    {
        formula: "POWER(B2, 3)",
        result: CALL_EXPRESSION("POWER", [
            CELL_LITERAL(CELL_REFERENCE("B2")),
            NUMERIC_LITERAL(3),
        ]),
    },
    {
        formula: "SUM(A1:B2)",
        result: CALL_EXPRESSION("SUM", [
            CELL_RANGE_LITERAL(CELL_REFERENCE("A1"), CELL_REFERENCE("B2")),
        ]),
    },
    {
        formula: "POWER(ABS(-12.5), 3)",
        result: CALL_EXPRESSION("POWER", [
            CALL_EXPRESSION("ABS", [
                UNARY_EXPRESSION("-", NUMERIC_LITERAL(12.5)),
            ]),
            NUMERIC_LITERAL(3),
        ]),
    },
];

export const LAMBDA_CALL_EXPRESSIONS = [
    {
        formula: "POWTWO(3)",
        result: BINARY_EXPRESSION("*", NUMERIC_LITERAL(3), NUMERIC_LITERAL(3)),
        aliases: new Map(),
        lambdas: new Map([
            ["POWTWO", { identifier: "POWTWO", args: ["x"], body: "x * x" }],
        ]),
    },
    {
        formula: "POWTHREE(3)",
        result: BINARY_EXPRESSION(
            "*",
            BINARY_EXPRESSION("*", NUMERIC_LITERAL(3), NUMERIC_LITERAL(3)),
            NUMERIC_LITERAL(3),
        ),
        aliases: new Map(),
        lambdas: new Map([
            [
                "POWTHREE",
                { identifier: "POWTHREE", args: ["x"], body: "x * x * x" },
            ],
        ]),
    },
];
