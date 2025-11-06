import { Lexer, Token, TokenType } from "@/engine/lexer";

describe("Lexer", () => {
    it("should tokenize numeric literals", () => {
        expectTokens("12", [createToken(TokenType.Number, "12")]);
        expectTokens("20.5", [createToken(TokenType.Number, "20.5")]);
        expectTokens("5.682", [createToken(TokenType.Number, "5.682")]);
    });

    it("should tokenize boolean literals", () => {
        expectTokens("TRUE", [createToken(TokenType.Boolean, "TRUE")]);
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

    it("should throw error on single asssignment operator", () => {
        expect(() => new Lexer().tokenize("1 = 2")).toThrow(
            "Expected '==', got '='",
        );
    });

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
});
