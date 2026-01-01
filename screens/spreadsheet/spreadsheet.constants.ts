import { Cell } from "./spreadsheet.model";

// number of spreadsheet rows
export const ROWS = 200;
// number of spreadsheet columns
export const COLS = 100;

// number of rows in one canvas
export const CANVAS_ROWS = 40;
// number of columns in one canvas
export const CANVAS_COLS = 20;

// total number of horizontal canvases
export const HORIZONTAL_CANVAS_COUNT = Math.ceil(COLS / CANVAS_COLS);
// total number of vertical canvases
export const VERTICAL_CANVAS_COUNT = Math.ceil(ROWS / CANVAS_ROWS);

// width of a spreadsheet cell in pixels
export const CELL_WIDTH = 110;
// height of a spreadsheet cell in pixels
export const CELL_HEIGHT = 25;

// width of a canvas in pixels
export const CANVAS_WIDTH = CANVAS_COLS * CELL_WIDTH;
// height of a canvas in pixels
export const CANVAS_HEIGHT = CANVAS_ROWS * CELL_HEIGHT;

// width of the spreadsheet container in pixels
export const CONTAINER_WIDTH = COLS * CELL_WIDTH;
// height of the spreadsheet container in pixels
export const CONTAINER_HEIGHT = ROWS * CELL_HEIGHT;

// number of canvases to render beyond the visible viewport
export const CANVAS_BUFFER = 1;
// number of cells to render beyond the visible viewport
export const CELL_BUFFER = 10;

// default speed of the simulation
export const DEFAULT_SPEED = 25;

// array of row indicator cells
export const ROW_INDICATOR_CELLS = Array.from({ length: ROWS + 1 }).map(
    (_, index) => index,
);
// array of column indicator cells
export const COL_INDICATOR_CELLS = Array.from({ length: COLS + 1 }).map(
    (_, index) => index,
);

export const CELL_FORMULA_DIVIDER = "=>";

export const NUMBER_DECIMALS = 3;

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
