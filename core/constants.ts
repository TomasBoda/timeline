import { Cell } from "@/core/types";

/** Default speed of the simulation */
export const DEFAULT_SPEED = 25;

/** Divider for default/primary cell formula */
export const CELL_FORMULA_DIVIDER = "=>";

/** Name of the default (first) spreadsheet sheet */
export const DEFAULT_SHEET = "Sheet 1";

/** Separator between the sheet name and the cell ID (e.g. Sheet 1!A1) */
export const SHEET_SEPARATOR = "!";

/** Maximum length of a sheet name */
export const SHEET_NAME_MAX_LENGTH = 31;

/** Number of decimal places for number formatting */
export const NUMBER_DECIMALS = 6;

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
