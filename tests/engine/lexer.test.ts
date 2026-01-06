import { Lexer, Token, TokenType } from "@/engine/lexer";

describe("Lexer", () => {
    // empty formula

    it("should tokenize empty formula", () => {
        expectTokens("", []);
    });

    // numeric literals

    it("should tokenize numeric literals", () => {
        expectTokens("12", [NUMERIC_LITERAL("12")]);
        expectTokens("20.5", [NUMERIC_LITERAL("20.5")]);
        expectTokens("5.682", [NUMERIC_LITERAL("5.682")]);

        expectTokens("-12", [BIN_OP("-"), NUMERIC_LITERAL("12")]);
        expectTokens("-20.5", [BIN_OP("-"), NUMERIC_LITERAL("20.5")]);
        expectTokens("-5.682", [BIN_OP("-"), NUMERIC_LITERAL("5.682")]);
    });

    // boolean literals

    it("should tokenize boolean literals", () => {
        expectTokens("TRUE", [BOOLEAN_LITERAL("TRUE")]);
        expectTokens("true", [BOOLEAN_LITERAL("TRUE")]);
        expectTokens("True", [BOOLEAN_LITERAL("TRUE")]);
        expectTokens("TRUE", [BOOLEAN_LITERAL("TRUE")]);

        expectTokens("FALSE", [BOOLEAN_LITERAL("FALSE")]);
        expectTokens("false", [BOOLEAN_LITERAL("FALSE")]);
        expectTokens("False", [BOOLEAN_LITERAL("FALSE")]);
        expectTokens("FALSE", [BOOLEAN_LITERAL("FALSE")]);
    });

    // string literals

    it("should tokenize string literals", () => {
        expectTokens('""', [STRING_LITERAL("")]);
        expectTokens('"   "', [STRING_LITERAL("   ")]);
        expectTokens('"Hello, world!"', [STRING_LITERAL("Hello, world!")]);
        expectTokens('"12"', [STRING_LITERAL("12")]);
        expectTokens('"20.5"', [STRING_LITERAL("20.5")]);
        expectTokens('"TRUE"', [STRING_LITERAL("TRUE")]);
        expectTokens('"FALSE"', [STRING_LITERAL("FALSE")]);
    });

    // null literals

    it("should tokenize null literal", () => {
        expectTokens("NULL", [NULL_LITERAL()]);
        expectTokens("null", [NULL_LITERAL()]);
        expectTokens("Null", [NULL_LITERAL()]);
    });

    // identifiers

    it("should tokenize identifiers", () => {
        expectTokens("abc", [IDENTIFIER("ABC")]);
        expectTokens("Abc", [IDENTIFIER("ABC")]);
        expectTokens("aBc", [IDENTIFIER("ABC")]);

        expectTokens("MyFunction", [IDENTIFIER("MYFUNCTION")]);
        expectTokens("my_function", [IDENTIFIER("MY_FUNCTION")]);
    });

    // cell literals

    it("should tokenize cell literals", () => {
        expectTokens("A1", [CELL_LITERAL("A1")]);

        expectTokens("A2:B5", [
            CELL_LITERAL("A2"),
            COLON(),
            CELL_LITERAL("B5"),
        ]);

        expectTokens("SUM(A2:B5)", [
            IDENTIFIER("SUM"),
            OPEN_PAREN(),
            CELL_LITERAL("A2"),
            COLON(),
            CELL_LITERAL("B5"),
            CLOSE_PAREN(),
        ]);
    });

    it("should tokenize cell literals with $", () => {
        expectTokens("$A$1", [CELL_LITERAL("$A$1")]);
        expectTokens("$A1", [CELL_LITERAL("$A1")]);
        expectTokens("A$1", [CELL_LITERAL("A$1")]);

        expectTokens("$A$1:$B$2", [
            CELL_LITERAL("$A$1"),
            COLON(),
            CELL_LITERAL("$B$2"),
        ]);
    });

    // binary operators

    it("should tokenize additive binary operators", () => {
        expectTokens("1 + 2", [
            NUMERIC_LITERAL("1"),
            BIN_OP("+"),
            NUMERIC_LITERAL("2"),
        ]);

        expectTokens("1 - 2", [
            NUMERIC_LITERAL("1"),
            BIN_OP("-"),
            NUMERIC_LITERAL("2"),
        ]);

        expectTokens("1 + 2 - 3", [
            NUMERIC_LITERAL("1"),
            BIN_OP("+"),
            NUMERIC_LITERAL("2"),
            BIN_OP("-"),
            NUMERIC_LITERAL("3"),
        ]);
    });

    it("should tokenize multiplicative binary operators", () => {
        expectTokens("1 * 2", [
            NUMERIC_LITERAL("1"),
            BIN_OP("*"),
            NUMERIC_LITERAL("2"),
        ]);

        expectTokens("1 / 2", [
            NUMERIC_LITERAL("1"),
            BIN_OP("/"),
            NUMERIC_LITERAL("2"),
        ]);

        expectTokens("1 % 2", [
            NUMERIC_LITERAL("1"),
            BIN_OP("%"),
            NUMERIC_LITERAL("2"),
        ]);

        expectTokens("1 / 2 * 3 % 4", [
            NUMERIC_LITERAL("1"),
            BIN_OP("/"),
            NUMERIC_LITERAL("2"),
            BIN_OP("*"),
            NUMERIC_LITERAL("3"),
            BIN_OP("%"),
            NUMERIC_LITERAL("4"),
        ]);
    });

    // unary operators

    it("should tokenize unary operators", () => {
        expectTokens("-12.5", [BIN_OP("-"), NUMERIC_LITERAL("12.5")]);
        expectTokens("!TRUE", [UN_OP("!"), BOOLEAN_LITERAL("TRUE")]);
        expectTokens("!FALSE", [UN_OP("!"), BOOLEAN_LITERAL("FALSE")]);
    });

    // relational operators

    it("should tokenize relational operators", () => {
        expectTokens("1 == 2", [
            NUMERIC_LITERAL("1"),
            REL_OP("=="),
            NUMERIC_LITERAL("2"),
        ]);

        expectTokens("1 != 2", [
            NUMERIC_LITERAL("1"),
            REL_OP("!="),
            NUMERIC_LITERAL("2"),
        ]);

        expectTokens("1 > 2", [
            NUMERIC_LITERAL("1"),
            REL_OP(">"),
            NUMERIC_LITERAL("2"),
        ]);

        expectTokens("1 < 2", [
            NUMERIC_LITERAL("1"),
            REL_OP("<"),
            NUMERIC_LITERAL("2"),
        ]);

        expectTokens("1 >= 2", [
            NUMERIC_LITERAL("1"),
            REL_OP(">="),
            NUMERIC_LITERAL("2"),
        ]);

        expectTokens("1 <= 2", [
            NUMERIC_LITERAL("1"),
            REL_OP("<="),
            NUMERIC_LITERAL("2"),
        ]);
    });

    // parentheses

    it("should tokenize parentheses", () => {
        expectTokens("(1 + 2) * 3", [
            OPEN_PAREN(),
            NUMERIC_LITERAL("1"),
            BIN_OP("+"),
            NUMERIC_LITERAL("2"),
            CLOSE_PAREN(),
            BIN_OP("*"),
            NUMERIC_LITERAL("3"),
        ]);

        expectTokens("2 * (3 + 4) / 5", [
            NUMERIC_LITERAL("2"),
            BIN_OP("*"),
            OPEN_PAREN(),
            NUMERIC_LITERAL("3"),
            BIN_OP("+"),
            NUMERIC_LITERAL("4"),
            CLOSE_PAREN(),
            BIN_OP("/"),
            NUMERIC_LITERAL("5"),
        ]);
    });

    // brackets

    it("should tokenize brackets", () => {
        expectTokens("A1[-5]", [
            CELL_LITERAL("A1"),
            OPEN_BRACKET(),
            BIN_OP("-"),
            NUMERIC_LITERAL("5"),
            CLOSE_BRACKET(),
        ]);

        expectTokens("A1[-5:-10]", [
            CELL_LITERAL("A1"),
            OPEN_BRACKET(),
            BIN_OP("-"),
            NUMERIC_LITERAL("5"),
            COLON(),
            BIN_OP("-"),
            NUMERIC_LITERAL("10"),
            CLOSE_BRACKET(),
        ]);

        expectTokens("A2:A5[-5:-10]", [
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
        ]);
    });

    it("should tokenize commas", () => {
        expectTokens("SUM(1, 2, 3)", [
            IDENTIFIER("SUM"),
            OPEN_PAREN(),
            NUMERIC_LITERAL("1"),
            COMMA(),
            NUMERIC_LITERAL("2"),
            COMMA(),
            NUMERIC_LITERAL("3"),
            CLOSE_PAREN(),
        ]);
    });

    it("should tokenize colons", () => {
        expectTokens("A1:B2", [
            CELL_LITERAL("A1"),
            COLON(),
            CELL_LITERAL("B2"),
        ]);
    });

    it("should handle whitespace correctly", () => {
        expectTokens("   ", []);

        expectTokens("  A  +  B  ", [
            IDENTIFIER("A"),
            BIN_OP("+"),
            IDENTIFIER("B"),
        ]);
    });

    it("should tokenize complex combinations", () => {
        expectTokens("SUM(A1:A10) + MAX(B1:B5)", [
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
        ]);

        expectTokens("IF(A1 > 10, TRUE, FALSE)", [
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
        ]);

        expectTokens('CONCAT("Hello", ", ", "World")', [
            IDENTIFIER("CONCAT"),
            OPEN_PAREN(),
            STRING_LITERAL("Hello"),
            COMMA(),
            STRING_LITERAL(", "),
            COMMA(),
            STRING_LITERAL("World"),
            CLOSE_PAREN(),
        ]);
    });

    // errors

    it("should throw error on unrecognized symbol", () => {
        expect(() => new Lexer().tokenize("1 @ 2")).toThrow(
            "Unrecognized symbol '@'",
        );

        expect(() => new Lexer().tokenize("1 # 2")).toThrow(
            "Unrecognized symbol '#'",
        );

        expect(() => new Lexer().tokenize("1 & 2")).toThrow(
            "Unrecognized symbol '&'",
        );

        expect(() => new Lexer().tokenize("1 ^ 2")).toThrow(
            "Unrecognized symbol '^'",
        );
    });

    it("should throw error on incorrect number format", () => {
        expect(() => new Lexer().tokenize("12.34.56")).toThrow(
            "Number cannot contain more than one dot.",
        );
    });

    it("should throw error on single assignment operator", () => {
        expect(() => new Lexer().tokenize("1 = 2")).toThrow(
            "Expected '==', got '='",
        );
    });

    // utilities

    const expectTokens = (formula: string, tokens: Token[]) => {
        const actualTokens = new Lexer().tokenize(formula);
        expect(actualTokens).toEqual([
            ...tokens,
            createToken(TokenType.EOF, "EOF"),
        ]);
    };

    const createToken = (type: TokenType, value: string): Token => {
        return { type, value };
    };

    const IDENTIFIER = (value: string) =>
        createToken(TokenType.Identifier, value);

    const CELL_LITERAL = (value: string) =>
        createToken(TokenType.CellLiteral, value);

    const NULL_LITERAL = () => createToken(TokenType.NullLiteral, "NULL");

    const NUMERIC_LITERAL = (value: string) =>
        createToken(TokenType.Number, value);

    const BOOLEAN_LITERAL = (value: string) =>
        createToken(TokenType.Boolean, value);

    const STRING_LITERAL = (value: string) =>
        createToken(TokenType.String, value);

    const BIN_OP = (value: string) => createToken(TokenType.BinOp, value);
    const REL_OP = (value: string) => createToken(TokenType.RelOp, value);
    const UN_OP = (value: string) => createToken(TokenType.UnOp, value);

    const OPEN_PAREN = () => createToken(TokenType.OpenParen, "(");
    const CLOSE_PAREN = () => createToken(TokenType.CloseParen, ")");

    const OPEN_BRACKET = () => createToken(TokenType.OpenBracket, "[");
    const CLOSE_BRACKET = () => createToken(TokenType.CloseBracket, "]");

    const COMMA = () => createToken(TokenType.Comma, ",");
    const COLON = () => createToken(TokenType.Colon, ":");
});
