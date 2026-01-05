import { Lexer, Token, TokenType } from "@/engine/lexer";

describe("Lexer", () => {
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

    it("should tokenize empty formula", () => {
        expectTokens("", []);
    });

    it("should tokenize numeric literals", () => {
        expectTokens("12", [createToken(TokenType.Number, "12")]);
        expectTokens("20.5", [createToken(TokenType.Number, "20.5")]);
        expectTokens("5.682", [createToken(TokenType.Number, "5.682")]);
    });

    it("should tokenize numeric edge cases", () => {
        expectTokens("0", [createToken(TokenType.Number, "0")]);
        expectTokens("0.0", [createToken(TokenType.Number, "0.0")]);
        expectTokens("0.123", [createToken(TokenType.Number, "0.123")]);
        expectTokens("123.0", [createToken(TokenType.Number, "123.0")]);
    });

    it("should tokenize boolean literals", () => {
        expectTokens("TRUE", [createToken(TokenType.Boolean, "TRUE")]);
        expectTokens("FALSE", [createToken(TokenType.Boolean, "FALSE")]);
    });

    it("should handle boolean case insensitivity", () => {
        expectTokens("true", [createToken(TokenType.Boolean, "TRUE")]);
        expectTokens("True", [createToken(TokenType.Boolean, "TRUE")]);
        expectTokens("TRUE", [createToken(TokenType.Boolean, "TRUE")]);
        expectTokens("false", [createToken(TokenType.Boolean, "FALSE")]);
        expectTokens("False", [createToken(TokenType.Boolean, "FALSE")]);
        expectTokens("FALSE", [createToken(TokenType.Boolean, "FALSE")]);
    });

    it("should tokenize string literals", () => {
        expectTokens('"Hello, world!"', [
            createToken(TokenType.String, "Hello, world!"),
        ]);
        expectTokens('"12"', [createToken(TokenType.String, "12")]);
        expectTokens('"20.5"', [createToken(TokenType.String, "20.5")]);
        expectTokens('"TRUE"', [createToken(TokenType.String, "TRUE")]);
        expectTokens('"FALSE"', [createToken(TokenType.String, "FALSE")]);
    });

    it("should tokenize empty string", () => {
        expectTokens('""', [createToken(TokenType.String, "")]);
        expectTokens('"" + "test"', [
            createToken(TokenType.String, ""),
            createToken(TokenType.BinOp, "+"),
            createToken(TokenType.String, "test"),
        ]);
    });

    it("should tokenize identifiers", () => {
        expectTokens("abs", [createToken(TokenType.Identifier, "ABS")]);
        expectTokens("Abs", [createToken(TokenType.Identifier, "ABS")]);
        expectTokens("aBs", [createToken(TokenType.Identifier, "ABS")]);
        expectTokens("MyFunction", [
            createToken(TokenType.Identifier, "MYFUNCTION"),
        ]);
        expectTokens("my_function", [
            createToken(TokenType.Identifier, "MY_FUNCTION"),
        ]);
    });

    it("should tokenize null literal", () => {
        expectTokens("NULL", [createToken(TokenType.NullLiteral, "NULL")]);
        expectTokens("null", [createToken(TokenType.NullLiteral, "NULL")]);
        expectTokens("Null", [createToken(TokenType.NullLiteral, "NULL")]);
        expectTokens("NULL == NULL", [
            createToken(TokenType.NullLiteral, "NULL"),
            createToken(TokenType.RelOp, "=="),
            createToken(TokenType.NullLiteral, "NULL"),
        ]);
    });

    it("should tokenize additive binary operators", () => {
        expectTokens("1 + 2", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.BinOp, "+"),
            createToken(TokenType.Number, "2"),
        ]);
        expectTokens("1 - 2", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.BinOp, "-"),
            createToken(TokenType.Number, "2"),
        ]);
        expectTokens("1 + 2 - 3", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.BinOp, "+"),
            createToken(TokenType.Number, "2"),
            createToken(TokenType.BinOp, "-"),
            createToken(TokenType.Number, "3"),
        ]);
    });

    it("should tokenize multiplicative binary operators", () => {
        expectTokens("1 * 2", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.BinOp, "*"),
            createToken(TokenType.Number, "2"),
        ]);
        expectTokens("1 / 2", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.BinOp, "/"),
            createToken(TokenType.Number, "2"),
        ]);
        expectTokens("1 % 2", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.BinOp, "%"),
            createToken(TokenType.Number, "2"),
        ]);
        expectTokens("1 / 2 * 3 % 4", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.BinOp, "/"),
            createToken(TokenType.Number, "2"),
            createToken(TokenType.BinOp, "*"),
            createToken(TokenType.Number, "3"),
            createToken(TokenType.BinOp, "%"),
            createToken(TokenType.Number, "4"),
        ]);
    });

    it("should tokenize relational operators", () => {
        expectTokens("1 == 2", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.RelOp, "=="),
            createToken(TokenType.Number, "2"),
        ]);
        expectTokens("1 != 2", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.RelOp, "!="),
            createToken(TokenType.Number, "2"),
        ]);
        expectTokens("1 > 2", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.RelOp, ">"),
            createToken(TokenType.Number, "2"),
        ]);
        expectTokens("1 < 2", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.RelOp, "<"),
            createToken(TokenType.Number, "2"),
        ]);
        expectTokens("1 >= 2", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.RelOp, ">="),
            createToken(TokenType.Number, "2"),
        ]);
        expectTokens("1 <= 2", [
            createToken(TokenType.Number, "1"),
            createToken(TokenType.RelOp, "<="),
            createToken(TokenType.Number, "2"),
        ]);
    });

    it("should tokenize unary operators", () => {
        expectTokens("-1", [
            createToken(TokenType.BinOp, "-"),
            createToken(TokenType.Number, "1"),
        ]);
        expectTokens("!TRUE", [
            createToken(TokenType.UnOp, "!"),
            createToken(TokenType.Boolean, "TRUE"),
        ]);
        expectTokens("!FALSE", [
            createToken(TokenType.UnOp, "!"),
            createToken(TokenType.Boolean, "FALSE"),
        ]);
    });

    it("should tokenize parentheses", () => {
        expectTokens("(1 + 2) * 3", [
            createToken(TokenType.OpenParen, "("),
            createToken(TokenType.Number, "1"),
            createToken(TokenType.BinOp, "+"),
            createToken(TokenType.Number, "2"),
            createToken(TokenType.CloseParen, ")"),
            createToken(TokenType.BinOp, "*"),
            createToken(TokenType.Number, "3"),
        ]);
        expectTokens("2 * (3 + 4) / 5", [
            createToken(TokenType.Number, "2"),
            createToken(TokenType.BinOp, "*"),
            createToken(TokenType.OpenParen, "("),
            createToken(TokenType.Number, "3"),
            createToken(TokenType.BinOp, "+"),
            createToken(TokenType.Number, "4"),
            createToken(TokenType.CloseParen, ")"),
            createToken(TokenType.BinOp, "/"),
            createToken(TokenType.Number, "5"),
        ]);
    });

    it("should tokenize identifiers", () => {
        expectTokens("ABS(-12.34)", [
            createToken(TokenType.Identifier, "ABS"),
            createToken(TokenType.OpenParen, "("),
            createToken(TokenType.BinOp, "-"),
            createToken(TokenType.Number, "12.34"),
            createToken(TokenType.CloseParen, ")"),
        ]);
    });

    it("should tokenize cell literals", () => {
        expectTokens("A1", [createToken(TokenType.CellLiteral, "A1")]);
        expectTokens("A2:B5", [
            createToken(TokenType.CellLiteral, "A2"),
            createToken(TokenType.Colon, ":"),
            createToken(TokenType.CellLiteral, "B5"),
        ]);
        expectTokens("SUM(A2:B5)", [
            createToken(TokenType.Identifier, "SUM"),
            createToken(TokenType.OpenParen, "("),
            createToken(TokenType.CellLiteral, "A2"),
            createToken(TokenType.Colon, ":"),
            createToken(TokenType.CellLiteral, "B5"),
            createToken(TokenType.CloseParen, ")"),
        ]);
    });

    it("should tokenize cell literals with $", () => {
        expectTokens("$A$1", [createToken(TokenType.CellLiteral, "$A$1")]);
        expectTokens("$A1", [createToken(TokenType.CellLiteral, "$A1")]);
        expectTokens("A$1", [createToken(TokenType.CellLiteral, "A$1")]);
        expectTokens("$A$1:$B$2", [
            createToken(TokenType.CellLiteral, "$A$1"),
            createToken(TokenType.Colon, ":"),
            createToken(TokenType.CellLiteral, "$B$2"),
        ]);
    });

    it("should tokenize brackets", () => {
        expectTokens("A1[-5]", [
            createToken(TokenType.CellLiteral, "A1"),
            createToken(TokenType.OpenBracket, "["),
            createToken(TokenType.BinOp, "-"),
            createToken(TokenType.Number, "5"),
            createToken(TokenType.CloseBracket, "]"),
        ]);
        expectTokens("A1[-5:-10]", [
            createToken(TokenType.CellLiteral, "A1"),
            createToken(TokenType.OpenBracket, "["),
            createToken(TokenType.BinOp, "-"),
            createToken(TokenType.Number, "5"),
            createToken(TokenType.Colon, ":"),
            createToken(TokenType.BinOp, "-"),
            createToken(TokenType.Number, "10"),
            createToken(TokenType.CloseBracket, "]"),
        ]);
        expectTokens("A2:A5[-5:-10]", [
            createToken(TokenType.CellLiteral, "A2"),
            createToken(TokenType.Colon, ":"),
            createToken(TokenType.CellLiteral, "A5"),
            createToken(TokenType.OpenBracket, "["),
            createToken(TokenType.BinOp, "-"),
            createToken(TokenType.Number, "5"),
            createToken(TokenType.Colon, ":"),
            createToken(TokenType.BinOp, "-"),
            createToken(TokenType.Number, "10"),
            createToken(TokenType.CloseBracket, "]"),
        ]);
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

    it("should tokenize comma token", () => {
        expectTokens("SUM(1,2,3)", [
            createToken(TokenType.Identifier, "SUM"),
            createToken(TokenType.OpenParen, "("),
            createToken(TokenType.Number, "1"),
            createToken(TokenType.Comma, ","),
            createToken(TokenType.Number, "2"),
            createToken(TokenType.Comma, ","),
            createToken(TokenType.Number, "3"),
            createToken(TokenType.CloseParen, ")"),
        ]);
    });

    it("should tokenize colon token", () => {
        expectTokens("A1:B2", [
            createToken(TokenType.CellLiteral, "A1"),
            createToken(TokenType.Colon, ":"),
            createToken(TokenType.CellLiteral, "B2"),
        ]);
    });

    it("should handle whitespace correctly", () => {
        expectTokens("   ", []);
        expectTokens("  A  +  B  ", [
            createToken(TokenType.Identifier, "A"),
            createToken(TokenType.BinOp, "+"),
            createToken(TokenType.Identifier, "B"),
        ]);
    });

    it("should tokenize complex combinations", () => {
        expectTokens("SUM(A1:A10) + MAX(B1:B5)", [
            createToken(TokenType.Identifier, "SUM"),
            createToken(TokenType.OpenParen, "("),
            createToken(TokenType.CellLiteral, "A1"),
            createToken(TokenType.Colon, ":"),
            createToken(TokenType.CellLiteral, "A10"),
            createToken(TokenType.CloseParen, ")"),
            createToken(TokenType.BinOp, "+"),
            createToken(TokenType.Identifier, "MAX"),
            createToken(TokenType.OpenParen, "("),
            createToken(TokenType.CellLiteral, "B1"),
            createToken(TokenType.Colon, ":"),
            createToken(TokenType.CellLiteral, "B5"),
            createToken(TokenType.CloseParen, ")"),
        ]);
        expectTokens("IF(A1 > 10, TRUE, FALSE)", [
            createToken(TokenType.Identifier, "IF"),
            createToken(TokenType.OpenParen, "("),
            createToken(TokenType.CellLiteral, "A1"),
            createToken(TokenType.RelOp, ">"),
            createToken(TokenType.Number, "10"),
            createToken(TokenType.Comma, ","),
            createToken(TokenType.Boolean, "TRUE"),
            createToken(TokenType.Comma, ","),
            createToken(TokenType.Boolean, "FALSE"),
            createToken(TokenType.CloseParen, ")"),
        ]);
        expectTokens('CONCAT("Hello", ", ", "World")', [
            createToken(TokenType.Identifier, "CONCAT"),
            createToken(TokenType.OpenParen, "("),
            createToken(TokenType.String, "Hello"),
            createToken(TokenType.Comma, ","),
            createToken(TokenType.String, ", "),
            createToken(TokenType.Comma, ","),
            createToken(TokenType.String, "World"),
            createToken(TokenType.CloseParen, ")"),
        ]);
    });
});
