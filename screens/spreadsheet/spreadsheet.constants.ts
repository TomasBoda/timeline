import { Cell } from "./spreadsheet.model";

/** Number of spreadsheet rows */
export const ROWS = 200;
/** Number of spreadsheet columns */
export const COLS = 100;

/** Number of rows in one canvas */
export const CANVAS_ROWS = 40;
/** Number of columns in one canvas */
export const CANVAS_COLS = 20;

/** Total number of horizontal canvases */
export const HORIZONTAL_CANVAS_COUNT = Math.ceil(COLS / CANVAS_COLS);
/** Total number of vertical canvases */
export const VERTICAL_CANVAS_COUNT = Math.ceil(ROWS / CANVAS_ROWS);

/** Width of a spreadsheet cell in pixels */
export const CELL_WIDTH = 110;
/** Height of a spreadsheet cell in pixels */
export const CELL_HEIGHT = 25;

/** Width of a canvas in pixels */
export const CANVAS_WIDTH = CANVAS_COLS * CELL_WIDTH;
/** Height of a canvas in pixels */
export const CANVAS_HEIGHT = CANVAS_ROWS * CELL_HEIGHT;

/** Width of the spreadsheet container in pixels */
export const CONTAINER_WIDTH = COLS * CELL_WIDTH;
/** Height of the spreadsheet container in pixels */
export const CONTAINER_HEIGHT = ROWS * CELL_HEIGHT;

/** Number of canvases to render beyond the visible viewport */
export const CANVAS_BUFFER = 1;
/** Number of cells to render beyond the visible viewport */
export const CELL_BUFFER = 10;

/** Default speed of the simulation */
export const DEFAULT_SPEED = 25;

/** Array of row indicator cells */
export const ROW_INDICATOR_CELLS = Array.from({ length: ROWS + 1 }).map(
    (_, index) => index,
);
/** Array of column indicator cells */
export const COL_INDICATOR_CELLS = Array.from({ length: COLS + 1 }).map(
    (_, index) => index,
);

/** Divider for default/primary cell formula */
export const CELL_FORMULA_DIVIDER = "=>";

/** Number of decimal places for number formatting */
export const NUMBER_DECIMALS = 3;

/** Generic cell data */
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

/** Supported cell text colors */
export const CELL_COLORS = [
    { label: "Black", value: "#000000" },
    { label: "White", value: "#FFFFFF", border: "rgba(0,0,0,0.1)" },
];

/** Supported cell background colors */
export const CELL_BACKGROUNDS = [
    { label: "White", value: "transparent", border: "rgba(0,0,0,0.1)" },
    { label: "Black", value: "#000000" },
    { label: "Gray", value: "#f0f0f0" },

    { label: "Blue", value: "rgb(216,237,251)" },
    { label: "Violet", value: "rgb(221,221,247)" },
    { label: "Green", value: "rgb(213,239,221)" },
    { label: "Yellow", value: "rgb(252,239,205)" },
];

/** Supported cell reference colors */
export const REFERENCE_COLORS = [
    "#ff8f98",
    "#f0a673",
    "#a4c470",
    "#66b397",
    "#66d9cd",
];

/** Supported font sizes */
export const FONT_SIZES = [10, 12, 14, 16, 18, 20, 22, 24];
