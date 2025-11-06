"use client";

import { SUPPORTED_FUNCTIONS } from "@/engine/functions";
import { REFERENCE_COLORS } from "@/screens/spreadsheet/spreadsheet.constants";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import "@/styles/syntax-highlighting.css";
import Prism from "prismjs";
import { useMemo } from "react";
import { useFormula } from "./useFormula";
import { useSelection } from "./useSelection";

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
    operator: /[+\-*/^&=<>]/g,
    paren: /[()]/g,
    punctuation: /[,;]/g,
    whitespace: {
        pattern: /\s+/g,
    },
};

interface UseSyntaxHighlightingProps {
    value: string;
}

export const useSyntaxHighlighting = ({
    value,
}: UseSyntaxHighlightingProps) => {
    const formula = useFormula();
    const selection = useSelection();

    const selectedCell = useMemo(() => {
        if (!selection.selection?.start || !selection.selection?.end)
            return undefined;
        if (selection.selection?.start !== selection.selection?.end)
            return undefined;

        return selection.selection?.start;
    }, [selection.selection?.start, selection.selection?.end]);

    const highlighted = Prism.highlight(
        value,
        Prism.languages.spreadsheet,
        "javascript",
    );

    const highlightedWithReference = useMemo(() => {
        if (typeof window === "undefined") return highlighted;
        if (!formula.isFocused) return highlighted;

        const parser = new DOMParser();
        const doc = parser.parseFromString(highlighted, "text/html");
        const spans = doc.querySelectorAll("span.cell, span.range");

        const map: Map<string, string> = new Map();

        let index = 0;

        spans.forEach((span) => {
            if (span.classList.contains("cell")) {
                const parsedCell = SpreadsheetUtils.parseCellLiteral(
                    span.textContent as CellId,
                );
                const cellId = SpreadsheetUtils.cellCoordsToId(parsedCell);

                if (cellId === selectedCell) {
                    map.set(cellId, "var(--selection-border)");
                } else {
                    if (!map.has(cellId)) {
                        map.set(
                            cellId,
                            REFERENCE_COLORS[index % REFERENCE_COLORS.length],
                        );
                        index++;
                    }
                }
            } else if (span.classList.contains("range")) {
                const start = span.textContent.split(":")[0];
                const end = span.textContent.split(":")[1];

                const startCell = SpreadsheetUtils.parseCellLiteral(start);
                const endCell = SpreadsheetUtils.parseCellLiteral(end);

                const startCellId = SpreadsheetUtils.cellCoordsToId(startCell);
                const endCellId = SpreadsheetUtils.cellCoordsToId(endCell);

                if (!map.has(`${startCellId}:${endCellId}`)) {
                    map.set(
                        `${startCellId}:${endCellId}`,
                        REFERENCE_COLORS[index % REFERENCE_COLORS.length],
                    );
                    index++;
                }
            }
        });

        spans.forEach((span) => {
            if (span.classList.contains("cell")) {
                const parsedCell = SpreadsheetUtils.parseCellLiteral(
                    span.textContent as CellId,
                );
                const cellId = SpreadsheetUtils.cellCoordsToId(parsedCell);

                if (map.has(cellId)) {
                    span.setAttribute("style", "color: " + map.get(cellId));
                }
            } else if (span.classList.contains("range")) {
                const start = span.textContent.split(":")[0];
                const end = span.textContent.split(":")[1];

                const startCell = SpreadsheetUtils.parseCellLiteral(start);
                const endCell = SpreadsheetUtils.parseCellLiteral(end);

                const startCellId = SpreadsheetUtils.cellCoordsToId(startCell);
                const endCellId = SpreadsheetUtils.cellCoordsToId(endCell);

                if (map.has(`${startCellId}:${endCellId}`)) {
                    span.setAttribute(
                        "style",
                        "color: " + map.get(`${startCellId}:${endCellId}`),
                    );
                }
            }
        });

        return doc.body.innerHTML;
    }, [highlighted, formula.isFocused, selectedCell]);

    if (!value.trim().startsWith("=")) {
        return { highlighted: value };
    }

    return { highlighted: highlightedWithReference };
};
