import {
    BIN_OP,
    BOOLEAN_LITERAL,
    CELL_LITERAL,
    CLOSE_BRACKET,
    CLOSE_PAREN,
    COLON,
    COMMA,
    IDENTIFIER,
    NULL_LITERAL,
    NUMERIC_LITERAL,
    OPEN_BRACKET,
    OPEN_PAREN,
    REL_OP,
    STRING_LITERAL,
    UN_OP,
} from "./lexer.utils";

export const NUMERIC_LITERALS = [
    {
        formula: "12",
        tokens: [NUMERIC_LITERAL("12")],
    },
    {
        formula: "20.5",
        tokens: [NUMERIC_LITERAL("20.5")],
    },
    {
        formula: "5.682",
        tokens: [NUMERIC_LITERAL("5.682")],
    },
    {
        formula: "-12",
        tokens: [BIN_OP("-"), NUMERIC_LITERAL("12")],
    },
    {
        formula: "-20.5",
        tokens: [BIN_OP("-"), NUMERIC_LITERAL("20.5")],
    },
    {
        formula: "-5.682",
        tokens: [BIN_OP("-"), NUMERIC_LITERAL("5.682")],
    },
];

export const BOOLEAN_LITERALS = [
    {
        formula: "TRUE",
        tokens: [BOOLEAN_LITERAL("TRUE")],
    },
    {
        formula: "true",
        tokens: [BOOLEAN_LITERAL("TRUE")],
    },
    {
        formula: "True",
        tokens: [BOOLEAN_LITERAL("TRUE")],
    },
    {
        formula: "FALSE",
        tokens: [BOOLEAN_LITERAL("FALSE")],
    },
    {
        formula: "false",
        tokens: [BOOLEAN_LITERAL("FALSE")],
    },
    {
        formula: "False",
        tokens: [BOOLEAN_LITERAL("FALSE")],
    },
];

export const STRING_LITERALS = [
    {
        formula: '""',
        tokens: [STRING_LITERAL("")],
    },
    {
        formula: '"   "',
        tokens: [STRING_LITERAL("   ")],
    },
    {
        formula: '"Hello, world!"',
        tokens: [STRING_LITERAL("Hello, world!")],
    },
    {
        formula: '"12"',
        tokens: [STRING_LITERAL("12")],
    },
    {
        formula: '"20.5"',
        tokens: [STRING_LITERAL("20.5")],
    },
    {
        formula: '"TRUE"',
        tokens: [STRING_LITERAL("TRUE")],
    },
    {
        formula: '"FALSE"',
        tokens: [STRING_LITERAL("FALSE")],
    },
];

export const NULL_LITERALS = [
    {
        formula: "NULL",
        tokens: [NULL_LITERAL()],
    },
    {
        formula: "null",
        tokens: [NULL_LITERAL()],
    },
    {
        formula: "Null",
        tokens: [NULL_LITERAL()],
    },
];

export const IDENTIFIERS = [
    {
        formula: "abc",
        tokens: [IDENTIFIER("ABC")],
    },
    {
        formula: "Abc",
        tokens: [IDENTIFIER("ABC")],
    },
    {
        formula: "aBc",
        tokens: [IDENTIFIER("ABC")],
    },
    {
        formula: "MyFunction",
        tokens: [IDENTIFIER("MYFUNCTION")],
    },
    {
        formula: "my_function",
        tokens: [IDENTIFIER("MY_FUNCTION")],
    },
];

export const CELL_LITERALS = [
    {
        formula: "A1",
        tokens: [CELL_LITERAL("A1")],
    },
    {
        formula: "A2:B5",
        tokens: [CELL_LITERAL("A2"), COLON(), CELL_LITERAL("B5")],
    },
    {
        formula: "SUM(A2:B5)",
        tokens: [
            IDENTIFIER("SUM"),
            OPEN_PAREN(),
            CELL_LITERAL("A2"),
            COLON(),
            CELL_LITERAL("B5"),
            CLOSE_PAREN(),
        ],
    },
];

export const CELL_LITERALS_FIXED = [
    {
        formula: "$A$1",
        tokens: [CELL_LITERAL("$A$1")],
    },
    {
        formula: "$A1",
        tokens: [CELL_LITERAL("$A1")],
    },
    {
        formula: "A$1",
        tokens: [CELL_LITERAL("A$1")],
    },
    {
        formula: "$A$1:$B$2",
        tokens: [CELL_LITERAL("$A$1"), COLON(), CELL_LITERAL("$B$2")],
    },
];

export const ADDITIVE_BINARY_OPERATORS = [
    {
        formula: "1 + 2",
        tokens: [NUMERIC_LITERAL("1"), BIN_OP("+"), NUMERIC_LITERAL("2")],
    },
    {
        formula: "1 - 2",
        tokens: [NUMERIC_LITERAL("1"), BIN_OP("-"), NUMERIC_LITERAL("2")],
    },
    {
        formula: "1 + 2 - 3",
        tokens: [
            NUMERIC_LITERAL("1"),
            BIN_OP("+"),
            NUMERIC_LITERAL("2"),
            BIN_OP("-"),
            NUMERIC_LITERAL("3"),
        ],
    },
];

export const MULTIPLICATIVE_BINARY_OPERATORS = [
    {
        formula: "1 * 2",
        tokens: [NUMERIC_LITERAL("1"), BIN_OP("*"), NUMERIC_LITERAL("2")],
    },
    {
        formula: "1 / 2",
        tokens: [NUMERIC_LITERAL("1"), BIN_OP("/"), NUMERIC_LITERAL("2")],
    },
    {
        formula: "1 % 2",
        tokens: [NUMERIC_LITERAL("1"), BIN_OP("%"), NUMERIC_LITERAL("2")],
    },
    {
        formula: "1 / 2 * 3 % 4",
        tokens: [
            NUMERIC_LITERAL("1"),
            BIN_OP("/"),
            NUMERIC_LITERAL("2"),
            BIN_OP("*"),
            NUMERIC_LITERAL("3"),
            BIN_OP("%"),
            NUMERIC_LITERAL("4"),
        ],
    },
];

export const UNARY_OPERATORS = [
    {
        formula: "-12.5",
        tokens: [BIN_OP("-"), NUMERIC_LITERAL("12.5")],
    },
    {
        formula: "!TRUE",
        tokens: [UN_OP("!"), BOOLEAN_LITERAL("TRUE")],
    },
    {
        formula: "!FALSE",
        tokens: [UN_OP("!"), BOOLEAN_LITERAL("FALSE")],
    },
];

export const RELATIONAL_OPERATORS = [
    {
        formula: "1 == 2",
        tokens: [NUMERIC_LITERAL("1"), REL_OP("=="), NUMERIC_LITERAL("2")],
    },
    {
        formula: "1 != 2",
        tokens: [NUMERIC_LITERAL("1"), REL_OP("!="), NUMERIC_LITERAL("2")],
    },
    {
        formula: "1 > 2",
        tokens: [NUMERIC_LITERAL("1"), REL_OP(">"), NUMERIC_LITERAL("2")],
    },
    {
        formula: "1 < 2",
        tokens: [NUMERIC_LITERAL("1"), REL_OP("<"), NUMERIC_LITERAL("2")],
    },
    {
        formula: "1 >= 2",
        tokens: [NUMERIC_LITERAL("1"), REL_OP(">="), NUMERIC_LITERAL("2")],
    },
    {
        formula: "1 <= 2",
        tokens: [NUMERIC_LITERAL("1"), REL_OP("<="), NUMERIC_LITERAL("2")],
    },
];

export const PARENTHESES = [
    {
        formula: "(1 + 2) * 3",
        tokens: [
            OPEN_PAREN(),
            NUMERIC_LITERAL("1"),
            BIN_OP("+"),
            NUMERIC_LITERAL("2"),
            CLOSE_PAREN(),
            BIN_OP("*"),
            NUMERIC_LITERAL("3"),
        ],
    },
    {
        formula: "2 * (3 + 4) / 5",
        tokens: [
            NUMERIC_LITERAL("2"),
            BIN_OP("*"),
            OPEN_PAREN(),
            NUMERIC_LITERAL("3"),
            BIN_OP("+"),
            NUMERIC_LITERAL("4"),
            CLOSE_PAREN(),
            BIN_OP("/"),
            NUMERIC_LITERAL("5"),
        ],
    },
];

export const BRACKETS = [
    {
        formula: "A1[-5]",
        tokens: [
            CELL_LITERAL("A1"),
            OPEN_BRACKET(),
            BIN_OP("-"),
            NUMERIC_LITERAL("5"),
            CLOSE_BRACKET(),
        ],
    },
    {
        formula: "A1[-5:-10]",
        tokens: [
            CELL_LITERAL("A1"),
            OPEN_BRACKET(),
            BIN_OP("-"),
            NUMERIC_LITERAL("5"),
            COLON(),
            BIN_OP("-"),
            NUMERIC_LITERAL("10"),
            CLOSE_BRACKET(),
        ],
    },
    {
        formula: "A2:A5[-5:-10]",
        tokens: [
            CELL_LITERAL("A2"),
            COLON(),
            CELL_LITERAL("A5"),
            OPEN_BRACKET(),
            BIN_OP("-"),
            NUMERIC_LITERAL("5"),
            COLON(),
            BIN_OP("-"),
            NUMERIC_LITERAL("10"),
            CLOSE_BRACKET(),
        ],
    },
];

export const COMMAS = [
    {
        formula: "SUM(1, 2, 3)",
        tokens: [
            IDENTIFIER("SUM"),
            OPEN_PAREN(),
            NUMERIC_LITERAL("1"),
            COMMA(),
            NUMERIC_LITERAL("2"),
            COMMA(),
            NUMERIC_LITERAL("3"),
            CLOSE_PAREN(),
        ],
    },
];

export const COLONS = [
    {
        formula: "A1:B2",
        tokens: [CELL_LITERAL("A1"), COLON(), CELL_LITERAL("B2")],
    },
];

export const WHITESPACE = [
    {
        formula: "   ",
        tokens: [],
    },
    {
        formula: "  A  +  B  ",
        tokens: [IDENTIFIER("A"), BIN_OP("+"), IDENTIFIER("B")],
    },
];

export const COMPLEX_COMBINATIONS = [
    {
        formula: "SUM(A1:A10) + MAX(B1:B5)",
        tokens: [
            IDENTIFIER("SUM"),
            OPEN_PAREN(),
            CELL_LITERAL("A1"),
            COLON(),
            CELL_LITERAL("A10"),
            CLOSE_PAREN(),
            BIN_OP("+"),
            IDENTIFIER("MAX"),
            OPEN_PAREN(),
            CELL_LITERAL("B1"),
            COLON(),
            CELL_LITERAL("B5"),
            CLOSE_PAREN(),
        ],
    },
    {
        formula: "IF(A1 > 10, TRUE, FALSE)",
        tokens: [
            IDENTIFIER("IF"),
            OPEN_PAREN(),
            CELL_LITERAL("A1"),
            REL_OP(">"),
            NUMERIC_LITERAL("10"),
            COMMA(),
            BOOLEAN_LITERAL("TRUE"),
            COMMA(),
            BOOLEAN_LITERAL("FALSE"),
            CLOSE_PAREN(),
        ],
    },
    {
        formula: 'CONCAT("Hello", ", ", "World")',
        tokens: [
            IDENTIFIER("CONCAT"),
            OPEN_PAREN(),
            STRING_LITERAL("Hello"),
            COMMA(),
            STRING_LITERAL(", "),
            COMMA(),
            STRING_LITERAL("World"),
            CLOSE_PAREN(),
        ],
    },
];

export const ERRORS = [
    {
        formula: "1 @ 2",
        error: "Unrecognized symbol '@'",
    },
    {
        formula: "1 # 2",
        error: "Unrecognized symbol '#'",
    },
    {
        formula: "1 & 2",
        error: "Unrecognized symbol '&'",
    },
    {
        formula: "1 ^ 2",
        error: "Unrecognized symbol '^'",
    },
    {
        formula: "12.34.56",
        error: "Number cannot contain more than one dot.",
    },
    {
        formula: "1 = 2",
        error: "Expected '==', got '='",
    },
];
