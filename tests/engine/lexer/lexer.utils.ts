import { Lexer, Token, TokenType } from "@/core/spreadsheet-engine/lexer";

export const expectTokens = (formula: string, tokens: Token[]) => {
    const actualTokens = new Lexer().tokenize(formula);

    expect(actualTokens).toEqual([
        ...tokens,
        createToken(TokenType.EOF, "EOF"),
    ]);
};

export const expectError = (formula: string, error: string) => {
    expect(() => new Lexer().tokenize(formula)).toThrow(error);
};

const createToken = (type: TokenType, value: string): Token => ({
    type,
    value,
});

export const IDENTIFIER = (value: string) =>
    createToken(TokenType.Identifier, value);

export const CELL_LITERAL = (value: string) =>
    createToken(TokenType.CellLiteral, value);

export const NULL_LITERAL = () => createToken(TokenType.NullLiteral, "NULL");

export const NUMERIC_LITERAL = (value: string) =>
    createToken(TokenType.Number, value);

export const BOOLEAN_LITERAL = (value: string) =>
    createToken(TokenType.Boolean, value);

export const STRING_LITERAL = (value: string) =>
    createToken(TokenType.String, value);

export const BIN_OP = (value: string) => createToken(TokenType.BinOp, value);

export const REL_OP = (value: string) => createToken(TokenType.RelOp, value);

export const UN_OP = (value: string) => createToken(TokenType.UnOp, value);

export const OPEN_PAREN = () => createToken(TokenType.OpenParen, "(");

export const CLOSE_PAREN = () => createToken(TokenType.CloseParen, ")");

export const OPEN_BRACKET = () => createToken(TokenType.OpenBracket, "[");

export const CLOSE_BRACKET = () => createToken(TokenType.CloseBracket, "]");

export const COMMA = () => createToken(TokenType.Comma, ",");

export const COLON = () => createToken(TokenType.Colon, ":");
