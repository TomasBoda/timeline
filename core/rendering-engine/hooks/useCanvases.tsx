"use client";

import { useMemo } from "react";
import { Canvas } from "../canvas";
import {
    CANVAS_BUFFER,
    CANVAS_HEIGHT,
    CANVAS_WIDTH,
    HORIZONTAL_CANVAS_COUNT,
    VERTICAL_CANVAS_COUNT,
} from "../constants";
import { Scroll } from "../types";
import { ContainerSize } from "./useContainerSize";

interface UseCanvasesProps {
    scroll: Scroll;
    size: ContainerSize;
}

/**
 * Calculates canvases that should be rendered onto the virtualized spreadsheet based on scroll position
 * @param scroll horizontal and vertical scroll position inside the spreadsheet container
 * @returns canvases that should be rendered onto the virtualized spreadsheet
 */
export const useCanvases = ({ scroll, size }: UseCanvasesProps) => {
    const indexes = useMemo(() => {
        // if the container is not yet mounted, no canvases are rendered
        if (size.width === 0 || size.height === 0) return undefined;

        // index of the first column canvas inside the viewport
        const firstCanvasColIndex = Math.max(
            Math.floor(scroll.x / CANVAS_WIDTH) - CANVAS_BUFFER,
            0,
        );
        // index of the last column canvas inside the viewport
        const lastCanvasColIndex = Math.min(
            Math.floor((scroll.x + size.width) / CANVAS_WIDTH) + CANVAS_BUFFER,
            HORIZONTAL_CANVAS_COUNT - 1,
        );
        // index of the first row canvas inside the viewport
        const firstCanvasRowIndex = Math.max(
            Math.floor(scroll.y / CANVAS_HEIGHT) - CANVAS_BUFFER,
            0,
        );
        // index of the last row canvas inside the viewport
        const lastCanvasRowIndex = Math.min(
            Math.floor((scroll.y + size.height) / CANVAS_HEIGHT) +
                CANVAS_BUFFER,
            VERTICAL_CANVAS_COUNT - 1,
        );

        return {
            firstCanvasColIndex,
            lastCanvasColIndex,
            firstCanvasRowIndex,
            lastCanvasRowIndex,
        };
    }, [size.width, size.height, scroll.x, scroll.y]);

    // returns canvases that should be rendered onto the virtualized spreadsheet
    // takes into consideration a buffer for smoother rendering
    const canvases = useMemo(() => {
        if (!indexes) return [];

        const {
            firstCanvasColIndex,
            lastCanvasColIndex,
            firstCanvasRowIndex,
            lastCanvasRowIndex,
        } = indexes;

        const canvasesInViewport: Canvas[] = [];

        // iterate over all canvases (indexes) in the viewport and generate their metadata
        for (let i = firstCanvasColIndex; i <= lastCanvasColIndex; i++) {
            for (let j = firstCanvasRowIndex; j <= lastCanvasRowIndex; j++) {
                const canvas: Canvas = {
                    row: j,
                    col: i,
                    index: j * HORIZONTAL_CANVAS_COUNT + i,
                };

                canvasesInViewport.push(canvas);
            }
        }

        return canvasesInViewport;
    }, [indexes]);

    return { canvases };
};
