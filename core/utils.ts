import {
    CELL_FORMULA_DIVIDER,
    NUMBER_DECIMALS,
    SHEET_NAME_MAX_LENGTH,
    SHEET_SEPARATOR,
} from "@/core/constants";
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
import { Cell, CellCoords, CellId, SheetCellId } from "@/core/types";
import { CSSProperties } from "react";

/** Pattern of a single cell literal (e.g. A1, $B$2, ...) */
const CELL_PATTERN = String.raw`\$?[A-Z]{1,4}\$?\d+`;
/** Ensures that a cell literal is not a part of a longer identifier */
const CELL_BOUNDARY_BEFORE = String.raw`(?<![A-Za-z0-9_$])`;
/** Ensures that a cell literal is not a part of a longer identifier or a function call */
const CELL_BOUNDARY_AFTER = String.raw`(?![A-Za-z0-9_(])`;

/**
 * Matches either a string literal that is not a sheet name (skipped)
 * or a cell/range reference with an optional sheet prefix ("Sheet Name"!A1, Sheet2!A1:B2, ...)
 */
const REFERENCE_REGEX = new RegExp(
    String.raw`("[^"]*")(?!!(?!=))` +
        "|" +
        String.raw`(?:(?:"([^"]*)"|([A-Za-z_][A-Za-z0-9_]*))!(?!=))?` +
        `${CELL_BOUNDARY_BEFORE}(${CELL_PATTERN})${CELL_BOUNDARY_AFTER}` +
        `(?::${CELL_BOUNDARY_BEFORE}(${CELL_PATTERN})${CELL_BOUNDARY_AFTER})?`,
    "g",
);

/** Cell or range reference found inside a formula */
export interface FormulaReference {
    /** Raw sheet prefix including the separator (e.g. "Sheet Name"!), empty if not present */
    prefix: string;
    /** Name of the referenced sheet as written in the formula, undefined if not present */
    sheet?: string;
    /** Start cell of the reference (or the referenced cell) */
    start: string;
    /** End cell of the range reference */
    end?: string;
}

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
     * @param cellId ID of the cell (e.g. A1, B2, C3, ...), the sheet prefix is ignored (e.g. Sheet 1!A1)
     * @returns cell coordinates
     */
    export const cellIdToCoords = (
        cellId: CellId | SheetCellId,
    ): CellCoords => {
        const match = parseSheetCellId(cellId).cellId.match(/(\D+)(\d+)$/);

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
     * Creates a sheet-qualified cell ID
     * @param sheet name of the sheet
     * @param cellId ID of the cell inside the sheet (e.g. A1)
     * @returns sheet-qualified cell ID (e.g. Sheet 1!A1)
     */
    export const toSheetCellId = (
        sheet: string,
        cellId: CellId,
    ): SheetCellId => {
        return `${sheet}${SHEET_SEPARATOR}${cellId}`;
    };

    /**
     * Splits a (possibly) sheet-qualified cell ID into the sheet name and the cell ID
     * @param id sheet-qualified cell ID (e.g. Sheet 1!A1) or a plain cell ID (e.g. A1)
     * @returns sheet name (undefined for plain cell IDs) and the cell ID
     */
    export const parseSheetCellId = (
        id: string,
    ): { sheet?: string; cellId: CellId } => {
        const index = id.lastIndexOf(SHEET_SEPARATOR);

        if (index === -1) {
            return { sheet: undefined, cellId: id as CellId };
        }

        return {
            sheet: id.slice(0, index),
            cellId: id.slice(index + 1) as CellId,
        };
    };

    /**
     * Qualifies a cell ID with a sheet name if it is not qualified already
     * @param id plain or sheet-qualified cell ID
     * @param sheet sheet to use for plain cell IDs
     * @returns sheet-qualified cell ID
     */
    export const qualifyCellId = (id: string, sheet: string): SheetCellId => {
        const parsed = parseSheetCellId(id);
        return toSheetCellId(parsed.sheet ?? sheet, parsed.cellId);
    };

    /**
     * Finds the canonical name of a sheet (sheet names are case-insensitive)
     * @param name name of the sheet as written by the user
     * @param sheets existing sheet names
     * @returns canonical sheet name or undefined if the sheet does not exist
     */
    export const resolveSheetName = (
        name: string,
        sheets: string[],
    ): string | undefined => {
        const lowerCaseName = name.toLowerCase();
        return sheets.find((sheet) => sheet.toLowerCase() === lowerCaseName);
    };

    /**
     * Returns the formula prefix used to reference a sheet
     * @param sheet name of the sheet
     * @returns sheet prefix (e.g. "Sheet Name"!)
     */
    export const formatSheetPrefix = (sheet: string): string => {
        return `"${sheet}"${SHEET_SEPARATOR}`;
    };

    /**
     * Validates a new sheet name
     * @param name new name of the sheet
     * @param sheets existing sheet names
     * @param current current name of the sheet being renamed (if any)
     * @returns error message or undefined if the name is valid
     */
    export const validateSheetName = (
        name: string,
        sheets: string[],
        current?: string,
    ): string | undefined => {
        const trimmed = name.trim();

        if (trimmed === "") {
            return "Sheet name cannot be empty";
        }

        if (trimmed.length > SHEET_NAME_MAX_LENGTH) {
            return `Sheet name cannot be longer than ${SHEET_NAME_MAX_LENGTH} characters`;
        }

        if (trimmed.includes('"') || trimmed.includes(SHEET_SEPARATOR)) {
            return `Sheet name cannot contain '"' or '${SHEET_SEPARATOR}'`;
        }

        const existing = resolveSheetName(trimmed, sheets);

        if (existing && existing !== current) {
            return `Sheet '${existing}' already exists`;
        }

        return undefined;
    };

    /**
     * Replaces all cell and range references in a formula (string literals are left untouched)
     * @param formula formula string
     * @param replacer function returning the new textual representation of the reference
     * @returns formula with replaced references
     */
    export const replaceReferences = (
        formula: string,
        replacer: (reference: FormulaReference) => string,
    ): string => {
        return formula.replace(
            REFERENCE_REGEX,
            (
                match: string,
                stringLiteral?: string,
                quotedSheet?: string,
                identifierSheet?: string,
                start?: string,
                end?: string,
            ) => {
                if (stringLiteral !== undefined || start === undefined) {
                    return match;
                }

                const body = end === undefined ? start : `${start}:${end}`;
                const prefix = match.slice(0, match.length - body.length);
                const sheet = quotedSheet ?? identifierSheet;

                return replacer({ prefix, sheet, start, end });
            },
        );
    };

    /**
     * Returns all cell references from a formula (both single and range references)
     * qualified with the name of the sheet they reference (e.g. Sheet 1!A1, Sheet 1!A1:B2)
     * @param formula cell formula string
     * @param sheet sheet used for references without the sheet prefix
     * @param sheets existing sheet names (used to resolve the canonical sheet names)
     * @returns array of sheet-qualified cell references
     */
    export const getCellReferences = (
        formula: string,
        sheet: string,
        sheets: string[] = [],
    ): string[] => {
        const references: string[] = [];

        replaceReferences(formula, (reference) => {
            const id = normalizeReference(reference, sheet, sheets);
            if (id) references.push(id);
            return "";
        });

        return references;
    };

    /**
     * Converts a formula reference into a normalized sheet-qualified reference
     * @param reference formula reference
     * @param sheet sheet used for references without the sheet prefix
     * @param sheets existing sheet names (used to resolve the canonical sheet names)
     * @returns normalized reference (e.g. Sheet 1!A1, Sheet 1!A1:B2) or undefined if invalid
     */
    export const normalizeReference = (
        reference: FormulaReference,
        sheet: string,
        sheets: string[] = [],
    ): string | undefined => {
        const referenceSheet =
            reference.sheet === undefined
                ? sheet
                : (resolveSheetName(reference.sheet, sheets) ??
                  reference.sheet);

        const startCell = SpreadsheetUtils.parseCellLiteral(reference.start);
        if (!startCell) return undefined;
        const startCellId = SpreadsheetUtils.cellCoordsToId(startCell);

        if (reference.end === undefined) {
            return toSheetCellId(referenceSheet, startCellId);
        }

        const endCell = SpreadsheetUtils.parseCellLiteral(reference.end);
        if (!endCell) return undefined;
        const endCellId = SpreadsheetUtils.cellCoordsToId(endCell);

        return `${referenceSheet}${SHEET_SEPARATOR}${startCellId}:${endCellId}`;
    };

    /**
     * Shifts all relative cell references in a formula by the given offsets
     * (sheet prefixes and string literals are preserved)
     * @param formula formula string
     * @param colOffset column offset
     * @param rowOffset row offset
     * @returns formula with shifted references
     */
    export const shiftFormula = (
        formula: string,
        colOffset: number,
        rowOffset: number,
    ): string => {
        return replaceReferences(formula, ({ prefix, start, end }) => {
            const shiftedStart = shiftCellReference(
                start,
                colOffset,
                rowOffset,
            );

            if (end === undefined) {
                return prefix + shiftedStart;
            }

            const shiftedEnd = shiftCellReference(end, colOffset, rowOffset);
            return `${prefix}${shiftedStart}:${shiftedEnd}`;
        });
    };

    /**
     * Renames all references to a sheet inside a formula
     * @param formula formula string
     * @param oldName current name of the sheet
     * @param newName new name of the sheet
     * @returns formula with renamed sheet references
     */
    export const renameSheetInFormula = (
        formula: string,
        oldName: string,
        newName: string,
    ): string => {
        const lowerCaseOldName = oldName.toLowerCase();

        return replaceReferences(formula, ({ prefix, sheet, start, end }) => {
            const newPrefix =
                sheet !== undefined && sheet.toLowerCase() === lowerCaseOldName
                    ? formatSheetPrefix(newName)
                    : prefix;

            return end === undefined
                ? newPrefix + start
                : `${newPrefix}${start}:${end}`;
        });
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
