import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { Token, TokenType } from "./lexer.model";

export class Lexer {
    private formula: string[] = [];
    private tokens: Token[] = [];

    public tokenize(formula: string): Token[] {
        this.formula = formula.split("");
        this.tokens = [];

        while (this.at()) {
            const value = this.at();

            if (this.isSkippable(value)) {
                this.next();
                continue;
            }

            switch (value) {
                case "(": {
                    this.token(TokenType.OpenParen, value);
                    this.next();
                    break;
                }
                case ")": {
                    this.token(TokenType.CloseParen, value);
                    this.next();
                    break;
                }
                case ",": {
                    this.token(TokenType.Comma, value);
                    this.next();
                    break;
                }
                case ".": {
                    this.token(TokenType.Dot, value);
                    this.next();
                    break;
                }
                case ":": {
                    this.token(TokenType.Colon, value);
                    this.next();
                    break;
                }
                case "+":
                case "-":
                case "*":
                case "/":
                case "%": {
                    this.token(TokenType.BinOp, value);
                    this.next();
                    break;
                }
                case "=": {
                    this.next();

                    if (this.at() === "=") {
                        this.token(TokenType.RelOp, "==");
                        this.next();
                        break;
                    }

                    throw new Error("Expected '==', got '='");
                }
                case "!": {
                    this.next();

                    if (this.at() === "=") {
                        this.token(TokenType.RelOp, "!=");
                        this.next();
                        break;
                    }

                    this.token(TokenType.UnOp, "!");
                    break;
                }
                case ">": {
                    let operator = this.next();

                    if (this.at() === "=") {
                        operator += this.next();
                    }

                    this.token(TokenType.RelOp, operator);
                    break;
                }
                case "<": {
                    let operator = this.next();

                    if (this.at() === "=") {
                        operator += this.next();
                    }

                    this.token(TokenType.RelOp, operator);
                    break;
                }
                default: {
                    if (this.isAlpha(value) || value === "$") {
                        this.tokenizeIdentifier(value);
                        break;
                    }

                    if (this.isNumber(value)) {
                        this.tokenizeNumber(value);
                        break;
                    }

                    if (this.at() === '"') {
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

    private tokenizeIdentifier(value: string): void {
        let identifier = value;

        this.next();

        while (
            this.at() !== undefined &&
            (this.isAlpha(this.at()!) ||
                this.isNumber(this.at()!) ||
                this.at()! === "$")
        ) {
            identifier += this.next()!;
        }

        identifier = identifier.toUpperCase();

        switch (identifier) {
            case "TRUE":
            case "FALSE": {
                this.token(TokenType.Boolean, identifier);
                break;
            }
            default: {
                if (SpreadsheetUtils.parseCellLiteral(identifier)) {
                    this.token(TokenType.CellLiteral, identifier);
                } else {
                    this.token(TokenType.Identifier, identifier);
                }

                break;
            }
        }
    }

    private tokenizeNumber(value: string): void {
        let number = value;
        let foundDot = false;

        this.next();

        while (
            this.at() !== undefined &&
            (this.isNumber(this.at()!) || this.at()! === ".")
        ) {
            if (this.at()! === ".") {
                if (foundDot) {
                    throw new Error("Number cannot contain more than one dot.");
                }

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
        this.next();

        let string = "";

        while (this.at() !== '"') {
            string += this.next();
        }

        this.next();
        this.token(TokenType.String, string);
    }

    private token(type: TokenType, value: string): void {
        this.tokens.push({ type, value });
    }

    private at(): string | undefined {
        if (this.formula.length === 0) {
            return undefined;
        }

        return this.formula[0];
    }

    private next(): string | undefined {
        return this.formula.shift();
    }

    private isAlpha(value: string): boolean {
        return /^[A-Za-z]+$/.test(value);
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
