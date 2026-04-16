import { CELL_FORMULA_DIVIDER, NUMBER_DECIMALS } from "@/core/constants";
import {
    BOOLEAN_FALSE,
    BOOLEAN_TRUE,
} from "@/core/spreadsheet-engine/constants";
import {
    BooleanValue,
    NumberValue,
    StringValue,
    Value,
    ValueType,
} from "@/core/spreadsheet-engine/runtime";
import { Cell, CellCoords, CellId } from "@/core/types";
import { CSSProperties } from "react";

export namespace SpreadsheetUtils {
    /**
     * Converts column index to its textual representation
     * @param index index of the column
     * @returns textual representation of the column (e.g. A, B, C, ...)
     */
    export const colIndexToText = (index: number): string => {
        let column = "";
        index += 1;

        while (index > 0) {
            index--;
            column =
                String.fromCharCode((index % 26) + "A".charCodeAt(0)) + column;
            index = Math.floor(index / 26);
        }

        return column;
    };

    /**
     * Converts column's textual representation into column index
     * @param text textual representation of the column (e.g. A, B, C, ...)
     * @returns index of the column
     */
    export const colTextToIndex = (text: string): number => {
        let index = 0;

        for (let i = 0; i < text.length; i++) {
            index = index * 26 + (text.charCodeAt(i) - "A".charCodeAt(0) + 1);
        }

        return index - 1;
    };

    /**
     * Converts cell coordinates to cell ID
     * @param coords cell coordinates
     * @return ID of the cell (e.g. A1, B2, C3, ...)
     */
    export const cellCoordsToId = ({ ri, ci }: CellCoords): CellId => {
        const col = SpreadsheetUtils.colIndexToText(ci);
        const row = ri + 1;
        return `${col}${row}`;
    };

    /**
     * Converts cell ID to cell coordinates
     * @param cellId ID of the cell (e.g. A1, B2, C3, ...)
     * @returns cell coordinates
     */
    export const cellIdToCoords = (cellId: CellId): CellCoords => {
        const match = cellId.match(/(\D+)(\d+)$/);

        if (!match) {
            throw new Error("Invalid CellId format");
        }

        const colPart = match[1];
        const rowPart = match[2];

        const ci = SpreadsheetUtils.colTextToIndex(colPart);
        const ri = Number(rowPart) - 1;

        return { ri, ci };
    };

    /**
     * Returns an array of cell IDS contained in a selection range specified by start cell and end cell
     * @param start coordinates of the start cell
     * @param end coordinates of the end cell
     * @returns array of cell IDs contained in the selection range
     */
    export const getSelectedCells = (
        start: CellCoords,
        end: CellCoords,
    ): CellId[] => {
        const cells: CellId[] = [];

        for (let ri = start.ri; ri <= end.ri; ri++) {
            for (let ci = start.ci; ci <= end.ci; ci++) {
                const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
                cells.push(cellId);
            }
        }

        return cells;
    };

    /**
     * Parses raw cell formula string into the default formula and primary formula strings
     * @param formula raw cell formula string
     * @returns object containing default formula and primary formula strings
     */
    export const parseFormula = (
        formula: string,
    ): { default?: string; primary?: string } => {
        const rawFormula = (formula ?? "").trim();

        // if formula doesn't start with "=", it is not a formula
        if (!rawFormula.startsWith("=")) {
            return { default: undefined, primary: undefined };
        }

        const expression = rawFormula.replace(/^\s*=\s*/, "").trim();
        const arrowIndex = expression.indexOf(CELL_FORMULA_DIVIDER);

        // formula contains both the default formula and the primary formula
        if (arrowIndex !== -1) {
            const left = expression.slice(0, arrowIndex).trim();
            const right = expression.slice(arrowIndex + 2).trim();

            return {
                default: left || undefined,
                primary: right || undefined,
            };
        }

        // formula contains only the primary formula
        return {
            default: undefined,
            primary: expression || undefined,
        };
    };

    /**
     * Returns all cell references from a formula (both single and range references)
     * @param formula cell formula string
     * @returns array of cell references
     */
    export const getCellReferences = (formula: string): string[] => {
        // match either a range (A1:B2) or a single cell (A1)
        const referenceRegex =
            /(\$?[A-Z]{1,4}\$?\d+)(?::(\$?[A-Z]{1,4}\$?\d+))?/g;

        const references: string[] = [];

        for (const match of formula.matchAll(referenceRegex)) {
            const [, startRef, endRef] = match;

            const startCell = SpreadsheetUtils.parseCellLiteral(startRef);
            if (!startCell) continue;
            const startCellId = SpreadsheetUtils.cellCoordsToId(startCell);

            if (endRef) {
                const endCell = SpreadsheetUtils.parseCellLiteral(endRef);
                if (!endCell) continue;
                const endCellId = SpreadsheetUtils.cellCoordsToId(endCell);
                references.push(`${startCellId}:${endCellId}`);
            } else {
                references.push(startCellId);
            }
        }

        return references;
    };

    /**
     * Parses cell literal string into cell coordinates
     * @param value cell literal string (e.g. A1, B2, C3, ...)
     * @returns cell coordinates
     */
    export const parseCellLiteral = (value: string): CellCoords | undefined => {
        const cellRegex = /^([$]?)([A-Z]{1,4})([$]?)(\d+)$/;
        const match = value.match(cellRegex);

        if (!match) return undefined;

        const [, colFixed, col, rowFixed, row] = match;

        const ri = parseInt(row) - 1;
        const ci = SpreadsheetUtils.colTextToIndex(col);

        const rf = rowFixed === "$";
        const cf = colFixed === "$";

        return { ri, ci };
    };

    /**
     * Returns the style object for a cell
     * @param cell cell data (with optional styles)
     * @param isSelected whether the cell is currently selected
     * @returns style object for the cell
     */
    export const getCellStyle = (
        cell: Cell,
        isSelected: boolean,
    ): CSSProperties => {
        return {
            color: cell?.color ?? "#000000",
            backgroundColor:
                cell?.background ??
                (isSelected ? "var(--muted)" : "transparent"),
            fontWeight: cell?.bold ? "bold" : "normal",
            fontStyle: cell?.italic ? "italic" : "normal",
            textDecoration: cell?.underline ? "underline" : "none",
            fontSize: cell?.fontSize ?? 12,
        };
    };

    export const getErrorStyle = (): CSSProperties => {
        return {
            color: "var(--error-text)",
            backgroundColor: "var(--error-bg)",
        };
    };

    /**
     * Converts cell reference string into a new reference string offseted by the given row and column offsets
     * @param ref ID of the cell reference (e.g. A1, B2, C3, ...)
     * @param colOffset column offset
     * @param rowOffset row offset
     * @returns new cell reference ID
     */
    export const shiftCellReference = (
        ref: string,
        colOffset: number,
        rowOffset: number,
    ): string => {
        const match = ref.match(/(\$?)([A-Z]+)(\$?)(\d+)/);

        if (!match) return ref;

        const [, colDollar, colLetters, rowDollar, rowNumber] = match;

        let newColLetters = colLetters;
        let newRowNumber = parseInt(rowNumber, 10);

        if (!colDollar) {
            const currentColIndex = colLetters
                .split("")
                .reduce((acc, char) => acc * 26 + (char.charCodeAt(0) - 64), 0);
            const newColIndex = currentColIndex + colOffset;

            newColLetters = "";
            let index = newColIndex;

            while (index > 0) {
                const charCode = ((index - 1) % 26) + 65;
                newColLetters = String.fromCharCode(charCode) + newColLetters;
                index = Math.floor((index - 1) / 26);
            }
        }

        if (!rowDollar) {
            newRowNumber += rowOffset;
        }

        return `${colDollar}${newColLetters}${rowDollar}${newRowNumber}`;
    };

    /**
     * Returns a formatted string representation of a runtime value
     * @param value runtime value
     * @returns formatted string representation of the value
     */
    export const getFormattedCellValue = (value: Value): string => {
        switch (value.type) {
            case ValueType.Number: {
                const numberValue = value as NumberValue;

                if (
                    Number(numberValue.value.toFixed(NUMBER_DECIMALS)) ===
                    numberValue.value
                ) {
                    return numberValue.value.toString();
                }

                return numberValue.value.toFixed(NUMBER_DECIMALS);
            }
            case ValueType.Boolean:
                return (value as BooleanValue).value
                    ? BOOLEAN_TRUE
                    : BOOLEAN_FALSE;
            case ValueType.String:
                return (value as StringValue).value;
            case ValueType.Null:
                return "NULL";
            case ValueType.Point:
                return `POINT`;
            case ValueType.CategoricalCoord:
                return `COORD`;
            case ValueType.Scale:
                return `SCALE`;
            case ValueType.Shape:
                return `SHAPE`;
            case ValueType.Error:
                return "#ERROR";
            default:
                return "N/A";
        }
    };
}
