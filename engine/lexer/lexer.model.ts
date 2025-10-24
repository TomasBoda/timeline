export enum TokenType {
    Identifier = "Identifier",
    CellLiteral = "CellLiteral",

    Number = "Number",
    Boolean = "Boolean",
    String = "String",

    BinOp = "BinOp",
    RelOp = "RelOp",
    UnOp = "UnOp",

    OpenParen = "OpenParen",
    CloseParen = "CloseParen",

    Comma = "Comma",
    Dot = "Dot",
    Colon = "Colon",

    EOF = "EndOfFile",
}

export type Token = {
    type: TokenType;
    value: string;
};
