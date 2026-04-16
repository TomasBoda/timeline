"use client";

import { CellData } from "@/hooks/engine/useCellData";
import { useMemo } from "react";
import { CELL_BUFFER, CELL_HEIGHT, CELL_WIDTH, COLS, ROWS } from "../constants";
import { Scroll } from "../types";
import { ContainerSize } from "./useContainerSize";

interface UseCellsProps {
    scroll: Scroll;
    size: ContainerSize;
    data: CellData[];
}

/**
 * Hook that calculates cells that should be rendered onto the virtualized spreadsheet based on scroll position
 * @param scroll horizontal and vertical scroll position inside the spreadsheet container
 * @param data cell data
 * @returns cells that should be rendered onto the virtualized spreadsheet
 */
export const useCells = ({ scroll, size, data }: UseCellsProps) => {
    // calculates the start and end indexes of rows and columns that are visible in the viewport
    // takes into consideration a buffer of cells to render before and after the visible range
    const visibleRange = useMemo(() => {
        // index of the first row inside the viewport
        const rowStart = Math.max(
            Math.floor(scroll.y / CELL_HEIGHT) - CELL_BUFFER,
            0,
        );
        // index of the last row inside the viewport
        const rowEnd = Math.min(
            Math.ceil((scroll.y + size.height) / CELL_HEIGHT) + CELL_BUFFER,
            ROWS,
        );
        // index of the first column inside the viewport
        const colStart = Math.max(
            Math.floor(scroll.x / CELL_WIDTH) - CELL_BUFFER,
            0,
        );
        // index of the last column inside the viewport
        const colEnd = Math.min(
            Math.ceil((scroll.x + size.width) / CELL_WIDTH) + CELL_BUFFER,
            COLS,
        );

        return { rowStart, rowEnd, colStart, colEnd };
    }, [size.width, size.height, scroll.x, scroll.y]);

    const cells = useMemo(() => {
        const { rowStart, rowEnd, colStart, colEnd } = visibleRange;

        return data.filter((cell) => {
            return (
                cell.ri >= rowStart &&
                cell.ri < rowEnd &&
                cell.ci >= colStart &&
                cell.ci < colEnd
            );
        });
    }, [data, visibleRange]);

    return { cells };
};
