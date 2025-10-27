import { Cell } from "./spreadsheet.model";

export const SPREADSHEET_ROWS = 150;
export const SPREADSHEET_COLS = 50;
export const SPREADSHEET_SIZE = SPREADSHEET_ROWS * SPREADSHEET_COLS;

export const CELL_WIDTH = 120;
export const CELL_HEIGHT = 25;

export const PANEL_CELL_COUNT = 25;
export const PANEL_COUNT = SPREADSHEET_ROWS / PANEL_CELL_COUNT;

export const SPREADSHEET_PANELS = Array.from(Array(PANEL_COUNT * PANEL_COUNT));
export const PANEL_CELLS = Array.from(
    Array(PANEL_CELL_COUNT * PANEL_CELL_COUNT),
);

export const DEFAULT_CELL = "A1";

export const SPREADSHEET_ROW_CELLS = Array.from({
    length: SPREADSHEET_ROWS + 1,
});
export const SPREADSHEET_COL_CELLS = Array.from({
    length: SPREADSHEET_COLS + 1,
});

export const GENERIC_CELL: Cell = {
    formula: "",
    color: "#000000",
    background: undefined,
    fontSize: 12,
    bold: false,
    italic: false,
    underline: false,
    align: "left",
};

export const CELL_COLORS = [
    {
        label: "Black",
        value: "#000000",
    },
    {
        label: "White",
        value: "#FFFFFF",
        border: "rgba(0,0,0,0.1)",
    },
];

export const CELL_BACKGROUNDS = [
    {
        label: "White",
        value: "transparent",
        border: "rgba(0,0,0,0.1)",
    },
    {
        label: "Black",
        value: "#000000",
    },
    {
        label: "Gray",
        value: "#F7F7F7",
        border: "rgba(0,0,0,0.1)",
    },
    {
        label: "Salmon Pink",
        value: "#FF9AA2",
    },
    {
        label: "Melon",
        value: "#FFB7B2",
    },
    {
        label: "Pale Orange",
        value: "#FFDAC1",
    },
    {
        label: "Dirty White",
        value: "#E2F0CB",
    },
    {
        label: "Magic Mint",
        value: "#B5EAD7",
    },
    {
        label: "Aero Blue",
        value: "#C7EEEA",
    },
    {
        label: "Pale Pink",
        value: "#FCDCDF",
    },
];
