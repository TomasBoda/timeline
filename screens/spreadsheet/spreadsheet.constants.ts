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
