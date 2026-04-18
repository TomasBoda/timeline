"use client";

import { useContainerRef } from "@/hooks/general/useContainerRef";
import { useCallback, useEffect, useState } from "react";

/** Type representing the width and height of the spreadsheet container in pixels */
export interface ContainerSize {
    /** Width of the spreadsheet container in pixels */
    width: number;
    /** Height of the spreadsheet container in pixels */
    height: number;
}

/**
 * Calculates the current width and height of the spreadsheet container in pixels
 * @returns current width and height of the spreadsheet container in pixels
 */
export const useContainerSize = () => {
    const { spreadsheetRef } = useContainerRef();

    const [size, setSize] = useState<ContainerSize>({
        width: 0,
        height: 0,
    });

    const updateContainerSize = useCallback(() => {
        const container = spreadsheetRef.current;
        if (!container) return;

        const width = container.clientWidth;
        const height = container.clientHeight;

        setSize({ width, height });
    }, [spreadsheetRef]);

    useEffect(() => {
        updateContainerSize();
        window.addEventListener("resize", updateContainerSize);
        return () => window.removeEventListener("resize", updateContainerSize);
    }, [updateContainerSize]);

    return { size };
};
