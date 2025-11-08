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
        "spreadsheet",
    );

    const isCell = (element: Element) => element.classList.contains("cell");
    const isRange = (element: Element) => element.classList.contains("range");

    const getPureCellId = (cellId: string): CellId => {
        return SpreadsheetUtils.cellCoordsToId(
            SpreadsheetUtils.parseCellLiteral(cellId),
        );
    };

    const getPureCellRangeId = (cellRangeId: string): string => {
        const [startCellId, endCellId] = cellRangeId.split(":");
        return `${getPureCellId(startCellId)}:${getPureCellId(endCellId)}`;
    };

    const getColorMap = (elements: NodeListOf<Element>) => {
        let colorIndex = 0;
        const colorMap: Map<string, string> = new Map();

        for (const element of elements) {
            if (isCell(element)) {
                const cellId = getPureCellId(element.textContent);

                if (cellId === selectedCell) {
                    colorMap.set(cellId, "var(--selection-border)");
                    continue;
                }

                if (colorMap.has(cellId)) continue;

                colorMap.set(
                    cellId,
                    REFERENCE_COLORS[colorIndex % REFERENCE_COLORS.length],
                );

                colorIndex++;
                continue;
            }

            if (isRange(element)) {
                const cellRangeId = getPureCellRangeId(element.textContent);

                if (colorMap.has(cellRangeId)) continue;

                colorMap.set(
                    cellRangeId,
                    REFERENCE_COLORS[colorIndex % REFERENCE_COLORS.length],
                );

                colorIndex++;
                continue;
            }
        }

        return colorMap;
    };

    const setElementColor = (element: Element, color: string) => {
        element.setAttribute("style", "color: " + color);
    };

    const applyColorMap = (
        elements: NodeListOf<Element>,
        colorMap: Map<string, string>,
    ) => {
        for (const element of elements) {
            if (isCell(element)) {
                const cellId = getPureCellId(element.textContent);

                if (colorMap.has(cellId)) {
                    setElementColor(element, colorMap.get(cellId));
                }

                continue;
            }

            if (isRange(element)) {
                const cellRangeId = getPureCellRangeId(element.textContent);

                if (colorMap.has(cellRangeId)) {
                    setElementColor(element, colorMap.get(cellRangeId));
                }

                continue;
            }
        }
    };

    const highlightReferences = (elements: NodeListOf<Element>) => {
        const colorMap = getColorMap(elements);
        applyColorMap(elements, colorMap);
    };

    const highlightedWithReference = useMemo(() => {
        if (!formula.isFocused) return highlighted;
        if (typeof window === "undefined") return highlighted;

        const parser = new DOMParser();
        const doc = parser.parseFromString(highlighted, "text/html");
        const elements = doc.querySelectorAll("span.cell, span.range");

        highlightReferences(elements);

        return doc.body.innerHTML;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [highlighted, formula.isFocused, selectedCell]);

    if (!value.trim().startsWith("=")) {
        return { highlighted: value };
    }

    return { highlighted: highlightedWithReference };
};
