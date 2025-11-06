import { Cell } from "./spreadsheet.model";

export const ROWS = 300;
export const COLS = 26;

export const CANVAS_ROWS = 40;
export const CANVAS_COLS = 20;

export const CELL_WIDTH = 110;
export const CELL_HEIGHT = 25;

export const CANVAS_WIDTH = CANVAS_COLS * CELL_WIDTH;
export const CANVAS_HEIGHT = CANVAS_ROWS * CELL_HEIGHT;

export const CONTAINER_WIDTH = COLS * CELL_WIDTH;
export const CONTAINER_HEIGHT = ROWS * CELL_HEIGHT;

export const ROW_INDICATOR_CELLS = Array.from({ length: ROWS + 1 });
export const COL_INDICATOR_CELLS = Array.from({ length: COLS + 1 });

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

//export const REFERENCE_COLORS = ["red", "green", "blue", "violet", "orange"];

export const REFERENCE_COLORS = [
    "#ff8f98",
    "#f0a673",
    "#a4c470",
    "#66b397",
    "#66d9cd",
];
