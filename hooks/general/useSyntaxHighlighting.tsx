"use client";

import { LANGUAGE_GRAMMAR } from "@/core/spreadsheet-engine/language";
import { SpreadsheetUtils } from "@/core/utils";
import "@/styles/syntax-highlighting.css";
import Prism from "prismjs";
import { useMemo } from "react";
import { useSpreadsheet } from "../engine/useSpreadsheet";
import { useFormula } from "../spreadsheet/useFormula";
import { useReference } from "../spreadsheet/useReference";
import { useSelection } from "../spreadsheet/useSelection";

Prism.languages.spreadsheet = LANGUAGE_GRAMMAR;

interface UseSyntaxHighlightingProps {
    value: string;
}

export const useSyntaxHighlighting = ({
    value,
}: UseSyntaxHighlightingProps) => {
    const formula = useFormula();
    const selection = useSelection();
    const { references } = useReference();
    const { activeSheet, sheets } = useSpreadsheet();

    const highlighted = Prism.highlight(
        value,
        Prism.languages.spreadsheet,
        "spreadsheet",
    );

    /** Converts the text of a cell/range token into a sheet-qualified reference (e.g. Sheet 1!A1) */
    const getQualifiedReference = (text: string): string | undefined => {
        return SpreadsheetUtils.getCellReferences(text, activeSheet, sheets)[0];
    };

    const setElementColor = (element: Element, color: string) => {
        element.setAttribute("style", "color: " + color);
    };

    const highlightReferences = (
        elements: NodeListOf<Element>,
        references: Map<string, string>,
    ) => {
        for (const element of elements) {
            const reference = getQualifiedReference(element.textContent ?? "");
            if (!reference) continue;

            if (references.has(reference)) {
                setElementColor(element, references.get(reference)!);
            }
        }
    };

    const highlightedWithReference = useMemo(() => {
        if (!formula.isFocused) return highlighted;
        if (!references) return highlighted;
        if (typeof window === "undefined") return highlighted;

        const parser = new DOMParser();
        const doc = parser.parseFromString(highlighted, "text/html");
        const elements = doc.querySelectorAll("span.cell, span.range");

        highlightReferences(elements, references);

        return doc.body.innerHTML;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        highlighted,
        formula.isFocused,
        selection.selectedCell,
        references,
        activeSheet,
        sheets,
    ]);

    if (!value.trim().startsWith("=")) {
        return { highlighted: value };
    }

    return { highlighted: highlightedWithReference };
};
