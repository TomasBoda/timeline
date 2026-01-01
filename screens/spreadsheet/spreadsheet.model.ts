import { GraphCell } from "@/hooks/useGraph";
import { Lambda } from "@/hooks/useLambdas";

export type CellId = `${string}${number}`;

export interface CellCoords {
    ri: number;
    ci: number;
}

export interface Cell {
    formula: string;
    color: string;
    background?: string;
    fontSize: number;
    bold: boolean;
    italic: boolean;
    underline: boolean;
    align: "left" | "center" | "right";
}

// type representing the cell data of a spreadsheet project
export type SpreadsheetDataType = Record<CellId, Cell>;

// type representing the configuration object of a spreadsheet project
export type SpreadsheetConfigType = {
    resetCondition?: string;
    stopCondition?: string;
    pinnedCell?: CellId;
    aliases?: { [alias: string]: CellId };
    lambdas?: { [lambda: string]: Lambda };
    graphs?: GraphCell[];
    speed?: number;
};

// type representing a spreadsheet project contents
export type ProjectData = {
    data: SpreadsheetDataType;
    config: SpreadsheetConfigType;
};
