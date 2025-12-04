import { Cell } from "./spreadsheet.model";

export const ROWS = 400;
export const COLS = 100;

export const CANVAS_ROWS = 40;
export const CANVAS_COLS = 20;

export const CELL_WIDTH = 110;
export const CELL_HEIGHT = 25;

export const CANVAS_WIDTH = CANVAS_COLS * CELL_WIDTH;
export const CANVAS_HEIGHT = CANVAS_ROWS * CELL_HEIGHT;

export const CONTAINER_WIDTH = COLS * CELL_WIDTH;
export const CONTAINER_HEIGHT = ROWS * CELL_HEIGHT;

export const RENDER_BUFFER = 1;
export const VISIBLE_RANGE_BUFFER = 10;

export const ROW_INDICATOR_CELLS = Array.from({ length: ROWS + 1 }).map(
    (_, index) => index,
);
export const COL_INDICATOR_CELLS = Array.from({ length: COLS + 1 }).map(
    (_, index) => index,
);

export const CELL_FORMULA_DIVIDER = "=>";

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
        label: "Salmon",
        value: "#FF9AA2",
    },
    {
        label: "Melon",
        value: "#FFB7B2",
    },
    {
        label: "Orange",
        value: "#FFDAC1",
    },
    {
        label: "Green",
        value: "#E2F0CB",
    },
    {
        label: "Mint",
        value: "#B5EAD7",
    },
    {
        label: "Blue",
        value: "#C7EEEA",
    },
    {
        label: "Pink",
        value: "#FCDCDF",
    },
];

export const REFERENCE_COLORS = [
    "#ff8f98",
    "#f0a673",
    "#a4c470",
    "#66b397",
    "#66d9cd",
];

export const FONT_SIZES = [10, 12, 14, 16, 18, 20, 22, 24];
