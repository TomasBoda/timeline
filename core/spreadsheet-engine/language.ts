import type { Grammar } from "prismjs";
import { SUPPORTED_FUNCTIONS } from "./functions";

const NUMBER_PATTERN = /\b\d+(\.\d+)?\b/g;
const BOOLEAN_PATTERN = /\b(?:TRUE|FALSE)\b/i;
const STRING_PATTERN = /"(?:[^"]|"")*"/g;
const NULL_PATTERN = /\bNULL\b/i;
const CELL_PATTERN = /\$?([A-Z]+)\$?([0-9]+)/g;
const RANGE_PATTERN = /\$?([A-Z]+)\$?([0-9]+):\$?([A-Z]+)\$?([0-9]+)/g;
const SHEET_PREFIX = String.raw`(?:"[^"]*"|[A-Za-z_][A-Za-z0-9_]*)!(?!=)`;
const SHEET_CELL_PATTERN = new RegExp(
    `${SHEET_PREFIX}\\$?[A-Z]+\\$?[0-9]+`,
    "g",
);
const SHEET_RANGE_PATTERN = new RegExp(
    `${SHEET_PREFIX}\\$?[A-Z]+\\$?[0-9]+:\\$?[A-Z]+\\$?[0-9]+`,
    "g",
);
const OPERATOR_PATTERN = /[+\-*/^&=<>]/g;
const PAREN_PATTERN = /[()]/g;
const PUNCTUATION_PATTERN = /[,;]/g;
const FUNCTION_PATTERN = new RegExp(
    `\\b(?:${SUPPORTED_FUNCTIONS.join("|")})\\b`,
    "i",
);

const WHITESPACE_PATTERN = /\s+/g;

/** Grammar of the spreadsheet formula language */
export const LANGUAGE_GRAMMAR: Grammar = {
    // sheet-qualified references must be matched before strings ("Sheet Name"!A1)
    "sheet-range": {
        pattern: SHEET_RANGE_PATTERN,
        greedy: true,
        alias: "range",
    },
    "sheet-cell": {
        pattern: SHEET_CELL_PATTERN,
        greedy: true,
        alias: "cell",
    },
    string: {
        pattern: STRING_PATTERN,
        greedy: true,
    },
    function: {
        pattern: FUNCTION_PATTERN,
        greedy: true,
    },
    range: {
        pattern: RANGE_PATTERN,
        greedy: true,
    },
    cell: {
        pattern: CELL_PATTERN,
        greedy: true,
    },
    number: {
        pattern: NUMBER_PATTERN,
    },
    boolean: {
        pattern: BOOLEAN_PATTERN,
        greedy: true,
    },
    null: {
        pattern: NULL_PATTERN,
        greedy: true,
    },
    operator: OPERATOR_PATTERN,
    paren: PAREN_PATTERN,
    punctuation: PUNCTUATION_PATTERN,
    whitespace: {
        pattern: WHITESPACE_PATTERN,
    },
};
