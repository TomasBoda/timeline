import { GraphCell } from "@/hooks/spreadsheet/useGraph";
import { Lambda } from "@/hooks/spreadsheet/useLambdas";

/** Type representing a cell ID (e.g. A1, B2, C3, ...) */
export type CellId = `${string}${number}`;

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

/** Type representing spreadsheet data (cells and their contents) */
export type SpreadsheetDataType = Record<CellId, Cell>;

/** Type representing spreadsheet project configuration */
export type SpreadsheetConfigType = {
    resetCondition?: string;
    stopCondition?: string;
    pinnedCell?: CellId;
    aliases?: { [alias: string]: CellId };
    lambdas?: { [lambda: string]: Lambda };
    graphs?: GraphCell[];
    speed?: number;
};

/** Type representing spreadsheet project contents */
export type ProjectData = {
    data: SpreadsheetDataType;
    config: SpreadsheetConfigType;
};
