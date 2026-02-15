import {
    ADDITIVE_BINARY_OPERATORS,
    BOOLEAN_LITERALS,
    BRACKETS,
    CELL_LITERALS,
    CELL_LITERALS_FIXED,
    COLONS,
    COMMAS,
    COMPLEX_COMBINATIONS,
    ERRORS,
    IDENTIFIERS,
    MULTIPLICATIVE_BINARY_OPERATORS,
    NULL_LITERALS,
    NUMERIC_LITERALS,
    PARENTHESES,
    RELATIONAL_OPERATORS,
    STRING_LITERALS,
    UNARY_OPERATORS,
    WHITESPACE,
} from "./lexer.fixtures";
import { expectError, expectTokens } from "./lexer.utils";

describe("Lexer", () => {
    it("should tokenize empty formula", () => {
        expectTokens("", []);
    });

    it.each(NUMERIC_LITERALS)(
        'should tokenize numeric literal "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(BOOLEAN_LITERALS)(
        'should tokenize boolean literal "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(STRING_LITERALS)(
        'should tokenize string literal "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(NULL_LITERALS)(
        'should tokenize null literal "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(IDENTIFIERS)(
        'should tokenize identifier "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(CELL_LITERALS)(
        'should tokenize cell literal "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(CELL_LITERALS_FIXED)(
        'should tokenize fixed cell literal "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(ADDITIVE_BINARY_OPERATORS)(
        'should tokenize additive binary operator "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(MULTIPLICATIVE_BINARY_OPERATORS)(
        'should tokenize multiplicative binary operator "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(UNARY_OPERATORS)(
        'should tokenize unary operator "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(RELATIONAL_OPERATORS)(
        'should tokenize relational operator "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(PARENTHESES)(
        'should tokenize parentheses "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(BRACKETS)(
        'should tokenize bracket "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(COMMAS)(
        'should tokenize comma "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(COLONS)(
        'should tokenize colon "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(WHITESPACE)(
        'should tokenize whitespace "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(COMPLEX_COMBINATIONS)(
        'should tokenize complex combination "$formula"',
        ({ formula, tokens }) => {
            expectTokens(formula, tokens);
        },
    );

    it.each(ERRORS)(
        'should throw error "$error" on formula "$formula"',
        ({ formula, error }) => {
            expectError(formula, error);
        },
    );
});
