export enum TokenType {
    Identifier = "Identifier",
    CellLiteral = "CellLiteral",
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

export type Token = {
    type: TokenType;
    value: string;
};
