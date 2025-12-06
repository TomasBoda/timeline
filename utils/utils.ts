import { SUPPORTED_FUNCTIONS } from "@/engine/functions";
import "@/styles/syntax-highlighting.css";
import Prism from "prismjs";

Prism.languages.spreadsheet = {
    string: {
        pattern: /"(?:[^"]|"")*"/g,
        greedy: true,
    },
    function: {
        pattern: new RegExp(`\\b(?:${SUPPORTED_FUNCTIONS.join("|")})\\b`, "i"),
        greedy: true,
    },
    range: {
        pattern: /\$?([A-Z]+)\$?([0-9]+):\$?([A-Z]+)\$?([0-9]+)/g,
        greedy: true,
    },
    cell: {
        pattern: /\$?([A-Z]+)\$?([0-9]+)/g,
        greedy: true,
    },
    number: {
        pattern: /\b\d+(\.\d+)?\b/g,
    },
    boolean: {
        pattern: /\b(?:TRUE|FALSE)\b/i,
        greedy: true,
    },
    null: {
        pattern: /\bNULL\b/i,
        greedy: true,
    },
    operator: /[+\-*/^&=<>]/g,
    paren: /[()]/g,
    punctuation: /[,;]/g,
    whitespace: {
        pattern: /\s+/g,
    },
};

export namespace Utils {
    export const highlight = (formula: string) => {
        const highlighted = Prism.highlight(
            formula,
            Prism.languages.spreadsheet,
            "spreadsheet",
        );

        return highlighted;
    };
}
