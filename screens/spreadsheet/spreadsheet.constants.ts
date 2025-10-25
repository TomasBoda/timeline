import { Cell } from "./spreadsheet.model";

export const SPREADSHEET_ROWS = 1000;
export const SPREADSHEET_COLS = 1000;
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
    },
];

export const CELL_BACKGROUNDS = [
    {
        label: "White",
        value: "transparent",
    },
    {
        label: "Black",
        value: "#000000",
    },
    {
        label: "Gray",
        value: "#f5f5f5",
    },
    {
        label: "Red",
        value: "#FA9189",
    },
    {
        label: "Orange",
        value: "#FCAE7C",
    },
    {
        label: "Yellow",
        value: "#FFE699",
    },
    {
        label: "Green",
        value: "#B3F5BC",
    },
    {
        label: "Blue",
        value: "#9ae1f5",
    },

    {
        label: "Pink",
        value: "#E2CBF7",
    },
    {
        label: "Violet",
        value: "#D1BDFF",
    },
];
