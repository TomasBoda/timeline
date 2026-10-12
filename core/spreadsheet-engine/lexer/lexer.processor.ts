import { Token, TokenType } from "@/core/spreadsheet-engine/lexer";
import { SpreadsheetUtils } from "@/core/utils";
import { BOOLEAN_FALSE, BOOLEAN_TRUE } from "../constants";
import { LexerUtils } from "./lexer.utils";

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

    /**
     * Tokenizes the given formula into a list of tokens
     * @param formula formula to tokenize
     * @returns list of tokens
     */
    public tokenize(formula: string): Token[] {
        this.formula = formula;
        this.tokens = [];
        this.index = 0;

        while (this.at()) {
            const value = this.at();

            if (LexerUtils.isSkippable(value)) {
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
                    if (LexerUtils.isAlpha(value) || value === "$") {
                        this.next();
                        this.tokenizeIdentifier(value);
                        break;
                    }

                    if (LexerUtils.isNumber(value)) {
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

    /**
     * Tokenizes an identifier
     * @param value the first character of the identifier
     */
    private tokenizeIdentifier(value: string): void {
        let identifier = value;

        while (
            !!this.at() &&
            (LexerUtils.isAlpha(this.at()) ||
                LexerUtils.isNumber(this.at()) ||
                this.at() === "$" ||
                this.at() === "_")
        ) {
            identifier += this.next();
        }

        // unquoted sheet reference (e.g. Sheet2!A1), keeps the original casing
        if (this.isSheetSeparator()) {
            this.next();
            return this.token(TokenType.Sheet, identifier);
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

    /**
     * Tokenizes a number
     * @param value the first character of the number
     */
    private tokenizeNumber(value: string): void {
        let number = value;
        let foundDot = false;

        while (
            !!this.at() &&
            (LexerUtils.isNumber(this.at()) || this.at() === ".")
        ) {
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

    /**
     * Tokenizes a string
     */
    private tokenizeString(): void {
        let string = "";

        while (!!this.at() && this.at() !== '"') {
            string += this.next();
        }

        this.next();

        // quoted sheet reference (e.g. "Sheet Name"!A1)
        if (this.isSheetSeparator()) {
            this.next();
            return this.token(TokenType.Sheet, string);
        }

        this.token(TokenType.String, string);
    }

    /** Checks whether the current character separates a sheet name from a cell (and is not '!=') */
    private isSheetSeparator(): boolean {
        return this.at() === "!" && this.formula[this.index + 1] !== "=";
    }

    /**
     * Generates a token object
     * @param type type of the token
     * @param value value of the token
     */
    private token(type: TokenType, value: string): void {
        this.tokens.push({ type, value });
    }

    /** Retrieves the current character in the formula */
    private at() {
        return this.formula[this.index];
    }

    /** Advances the index to the next character in the formula and returns the previous character */
    private next() {
        const value = this.at();
        this.index++;
        return value;
    }
}
