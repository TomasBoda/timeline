/** Types of tokens in the lexer */
export enum TokenType {
    Identifier = "Identifier",
    CellLiteral = "CellLiteral",
    Sheet = "Sheet",
    NullLiteral = "NullLiteral",

    Number = "Number",
    Boolean = "Boolean",
    String = "String",

    BinOp = "BinOp",
    RelOp = "RelOp",
    UnOp = "UnOp",

    OpenParen = "OpenParen",
    CloseParen = "CloseParen",
    OpenBracket = "OpenBracket",
    CloseBracket = "CloseBracket",

    Dot = "Dot",
    Comma = "Comma",
    Colon = "Colon",

    EOF = "EndOfFile",
}

/** Token in the lexer */
export type Token = {
    /** Type of the token */
    type: TokenType;
    /** Value of the token */
    value: string;
};
