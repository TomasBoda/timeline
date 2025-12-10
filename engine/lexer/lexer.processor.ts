import { Token, TokenType } from "@/engine/lexer";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { BOOLEAN_FALSE, BOOLEAN_TRUE } from "../constants";

export class Lexer {
    private formula: string = "";
    private tokens: Token[] = [];

    private index: number = 0;

    private readonly singleCharacterTokens: Record<string, TokenType> = {
        "(": TokenType.OpenParen,
        ")": TokenType.CloseParen,
        "[": TokenType.OpenBracket,
        "]": TokenType.CloseBracket,
        ".": TokenType.Dot,
        ",": TokenType.Comma,
        ":": TokenType.Colon,
        "+": TokenType.BinOp,
        "-": TokenType.BinOp,
        "*": TokenType.BinOp,
        "/": TokenType.BinOp,
        "%": TokenType.BinOp,
    };

    public tokenize(formula: string): Token[] {
        this.formula = formula;
        this.tokens = [];
        this.index = 0;

        while (this.at()) {
            const value = this.at();

            if (this.isSkippable(value)) {
                this.next();
                continue;
            }

            // single-character tokens
            if (this.singleCharacterTokens[value]) {
                this.token(this.singleCharacterTokens[value], value);
                this.next();
                continue;
            }

            // multi-character tokens
            switch (value) {
                case "=": {
                    this.next();
                    if (this.next() !== "=")
                        throw new Error("Expected '==', got '='");
                    this.token(TokenType.RelOp, "==");
                    break;
                }
                case "!": {
                    this.next();

                    if (this.at() === "=") {
                        this.next();
                        this.token(TokenType.RelOp, "!=");
                    } else {
                        this.token(TokenType.UnOp, "!");
                    }

                    break;
                }
                case ">": {
                    let operator = this.next();
                    if (this.at() === "=") operator += this.next();
                    this.token(TokenType.RelOp, operator);
                    break;
                }
                case "<": {
                    let operator = this.next();
                    if (this.at() === "=") operator += this.next();
                    this.token(TokenType.RelOp, operator);
                    break;
                }
                default: {
                    if (this.isAlpha(value) || value === "$") {
                        this.next();
                        this.tokenizeIdentifier(value);
                        break;
                    }

                    if (this.isNumber(value)) {
                        this.next();
                        this.tokenizeNumber(value);
                        break;
                    }

                    if (this.at() === '"') {
                        this.next();
                        this.tokenizeString();
                        break;
                    }

                    throw new Error(`Unrecognized symbol '${this.at()}'`);
                }
            }
        }

        this.token(TokenType.EOF, "EOF");
        return this.tokens;
    }

    // tokenize utilities

    private tokenizeIdentifier(value: string): void {
        let identifier = value;

        while (
            !!this.at() &&
            (this.isAlpha(this.at()) ||
                this.isNumber(this.at()) ||
                this.at() === "$" ||
                this.at() === "_")
        ) {
            identifier += this.next();
        }

        identifier = identifier.toUpperCase();

        if ([BOOLEAN_TRUE, BOOLEAN_FALSE].includes(identifier)) {
            return this.token(TokenType.Boolean, identifier);
        }

        if (identifier === "NULL") {
            return this.token(TokenType.NullLiteral, "NULL");
        }

        if (!!SpreadsheetUtils.parseCellLiteral(identifier)) {
            return this.token(TokenType.CellLiteral, identifier);
        }

        this.token(TokenType.Identifier, identifier);
    }

    private tokenizeNumber(value: string): void {
        let number = value;
        let foundDot = false;

        while (!!this.at() && (this.isNumber(this.at()) || this.at() === ".")) {
            if (this.at() === ".") {
                if (foundDot)
                    throw new Error("Number cannot contain more than one dot.");

                foundDot = true;
                number += ".";
                this.next();
            } else {
                number += this.next();
            }
        }

        this.token(TokenType.Number, number);
    }

    private tokenizeString(): void {
        let string = "";

        while (!!this.at() && this.at() !== '"') {
            string += this.next();
        }

        this.next();
        this.token(TokenType.String, string);
    }

    // lexer utilities

    private token(type: TokenType, value: string): void {
        this.tokens.push({ type, value });
    }

    private at() {
        return this.formula[this.index];
    }

    private next() {
        const value = this.at();
        this.index++;
        return value;
    }

    // char utilities

    private isAlpha(value: string): boolean {
        const code = value.charCodeAt(0);
        const isLowerCaseAlpha = code >= 97 && code <= 122;
        const isUpperCaseAlpha = code >= 65 && code <= 90;
        return isLowerCaseAlpha || isUpperCaseAlpha;
    }

    private isNumber(value: string): boolean {
        const symbol = value.charCodeAt(0);

        const bounds = {
            lower: "0".charCodeAt(0),
            upper: "9".charCodeAt(0),
        };

        return symbol >= bounds.lower && symbol <= bounds.upper;
    }

    private isSkippable(value: string): boolean {
        return value === " ";
    }
}
