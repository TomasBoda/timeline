import { GraphCell } from "@/hooks/spreadsheet/useGraph";
import { Lambda } from "@/hooks/spreadsheet/useLambdas";

/** Type representing a cell ID (e.g. A1, B2, C3, ...) */
export type CellId = `${string}${number}`;

/** Type representing a sheet-qualified cell ID (e.g. Sheet 1!A1, Sheet 2!B2, ...) */
export type SheetCellId = `${string}!${CellId}`;

/** Type representing cell coordinates */
export interface CellCoords {
    /** Row index */
    ri: number;
    /** Column index */
    ci: number;
}

export type TextAlign = "left" | "center" | "right";

/** Type representing cell data (formula, styling, ...) */
export interface Cell {
    formula: string;
    color: string;
    background?: string;
    fontSize: number;
    bold: boolean;
    italic: boolean;
    underline: boolean;
    align: TextAlign;
}

/** Type representing spreadsheet data (sheet-qualified cells and their contents) */
export type SpreadsheetDataType = Record<SheetCellId, Cell>;

/** Type representing spreadsheet project configuration */
export type SpreadsheetConfigType = {
    resetCondition?: string;
    stopCondition?: string;
    sheets?: string[];
    pinnedCell?: SheetCellId;
    aliases?: { [alias: string]: SheetCellId };
    lambdas?: { [lambda: string]: Lambda };
    graphs?: GraphCell[];
    speed?: number;
};

/** Type representing spreadsheet project contents */
export type ProjectData = {
    data: SpreadsheetDataType;
    config: SpreadsheetConfigType;
};
