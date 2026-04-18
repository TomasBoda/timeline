/** Number of spreadsheet rows */
export const ROWS = 200;
/** Number of spreadsheet columns */
export const COLS = 100;

/** Width of a spreadsheet cell in pixels */
export const CELL_WIDTH = 110;
/** Height of a spreadsheet cell in pixels */
export const CELL_HEIGHT = 25;

/** Width of the spreadsheet container in pixels */
export const CONTAINER_WIDTH = COLS * CELL_WIDTH;
/** Height of the spreadsheet container in pixels */
export const CONTAINER_HEIGHT = ROWS * CELL_HEIGHT;

/** Number of rows in one canvas */
export const CANVAS_ROWS = 40;
/** Number of columns in one canvas */
export const CANVAS_COLS = 20;

/** Total number of horizontal canvases */
export const HORIZONTAL_CANVAS_COUNT = Math.ceil(COLS / CANVAS_COLS);
/** Total number of vertical canvases */
export const VERTICAL_CANVAS_COUNT = Math.ceil(ROWS / CANVAS_ROWS);

/** Width of a canvas in pixels */
export const CANVAS_WIDTH = CANVAS_COLS * CELL_WIDTH;
/** Height of a canvas in pixels */
export const CANVAS_HEIGHT = CANVAS_ROWS * CELL_HEIGHT;

/** Number of canvases to render beyond the visible viewport */
export const CANVAS_BUFFER = 1;
/** Number of cells to render beyond the visible viewport */
export const CELL_BUFFER = 10;

/** Array of row indicator cells */
export const ROW_INDICATOR_CELLS = Array.from({ length: ROWS + 1 }).map(
    (_, index) => index,
);
/** Array of column indicator cells */
export const COL_INDICATOR_CELLS = Array.from({ length: COLS + 1 }).map(
    (_, index) => index,
);
