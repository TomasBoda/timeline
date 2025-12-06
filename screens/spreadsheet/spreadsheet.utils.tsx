import { BOOLEAN_FALSE, BOOLEAN_TRUE } from "@/engine/constants";
import {
    BooleanValue,
    CategoricalCoordValue,
    NumberValue,
    PointValue,
    StringValue,
    Value,
    ValueType,
} from "@/engine/runtime/runtime.model";
import { CSSProperties } from "react";
import { CELL_FORMULA_DIVIDER } from "./spreadsheet.constants";
import { Cell, CellCoords, CellId } from "./spreadsheet.model";

export namespace SpreadsheetUtils {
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

    export const colTextToIndex = (text: string): number => {
        let index = 0;

        for (let i = 0; i < text.length; i++) {
            index = index * 26 + (text.charCodeAt(i) - "A".charCodeAt(0) + 1);
        }

        return index - 1;
    };

    export const cellCoordsToId = ({ ri, ci }: CellCoords): CellId => {
        const col = SpreadsheetUtils.colIndexToText(ci);
        const row = ri + 1;
        return `${col}${row}`;
    };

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

    export const getSelectedCells = (
        start: CellCoords,
        end: CellCoords,
    ): CellId[] => {
        const cells: CellId[] = [];

        for (let ri = start.ri; ri <= end.ri; ri++) {
            for (let ci = start.ci; ci <= end.ci; ci++) {
                cells.push(SpreadsheetUtils.cellCoordsToId({ ri, ci }));
            }
        }

        return cells;
    };

    export const parseFormula = (
        formula: string,
    ): { default?: string; primary?: string } => {
        const rawFormula = (formula ?? "").trim();

        // static value
        if (!rawFormula.startsWith("=")) {
            return { default: undefined, primary: undefined };
        }

        const expression = rawFormula.replace(/^\s*=\s*/, "").trim();
        const arrowIndex = expression.indexOf(CELL_FORMULA_DIVIDER);

        // default and primary formula
        if (arrowIndex !== -1) {
            const left = expression.slice(0, arrowIndex).trim();
            const right = expression.slice(arrowIndex + 2).trim();

            return {
                default: left || undefined,
                primary: right || undefined,
            };
        }

        // primary formula only
        return {
            default: undefined,
            primary: expression || undefined,
        };
    };

    export const getCellReferences = (formula: string): string[] => {
        // Match either a range (A1:B2) or a single cell (A1)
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

    export const getFormattedCellValue = (value: Value): string => {
        switch (value.type) {
            case ValueType.Number: {
                const numberValue = value as NumberValue;

                if (
                    Number(numberValue.value.toFixed(2)) === numberValue.value
                ) {
                    return numberValue.value.toString();
                }

                return numberValue.value.toFixed(2);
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
                const point = value as PointValue;
                return `POINT(${point.value.x}, ${point.value.y})`;
            case ValueType.CategoricalCoord:
                const categoricalCoord = value as CategoricalCoordValue;
                return `CATEGORICALCOORD(${categoricalCoord.value[0]}, ${categoricalCoord.value[1]})`;
            case ValueType.Scale:
                return `SCALE`;
            case ValueType.Shape:
                return `SHAPE`;
            case ValueType.Graph:
                return `GRAPH`;
            case ValueType.Error:
                return "#ERROR";
            default:
                return "N/A";
        }
    };
}
