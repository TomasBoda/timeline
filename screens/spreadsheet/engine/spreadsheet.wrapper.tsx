"use client";

import { GraphCells } from "@/components/graph/graph-cell.component";
import { useCellData } from "@/hooks/useCellData";
import { useContainerRef } from "@/hooks/useContainerRef";
import { useFormula } from "@/hooks/useFormula";
import { useGraph } from "@/hooks/useGraph";
import { useMetaKey } from "@/hooks/useMetaKey";
import { useReference } from "@/hooks/useReference";
import { useSelection } from "@/hooks/useSelection";
import { VirtualizedSpreadsheet } from "@/screens/spreadsheet/engine/spreadsheet.virtualized";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import React, {
    KeyboardEvent,
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";
import { CELL_HEIGHT, CELL_WIDTH } from "../spreadsheet.constants";
import { Indicators } from "./spreadsheet.indicators";

// helper type for scroll position
interface Scroll {
    x: number;
    y: number;
}

interface SpreadsheetWrapperProps {
    onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
    onClick: (cellId: CellId) => void;
    onReferenceClick: (cellId: CellId) => void;
    onDragRelease: () => void;
}

/**
 * Component that renders app-specific UI and logic on top of the virtualized spreadsheet
 * such as selection, references and cell indicators
 */
export const SpreadsheetWrapper = ({
    onKeyDown,
    onClick,
    onReferenceClick,
    onDragRelease,
}: SpreadsheetWrapperProps) => {
    const selection = useSelection();
    const reference = useReference();
    const formula = useFormula();
    const graph = useGraph();

    const data = useCellData();
    const { isMetaKeyDown } = useMetaKey();
    const { containerRef, spreadsheetRef } = useContainerRef();

    const isReferencing = isMetaKeyDown && formula.isFocused;

    const leftIndicatorRef = useRef<HTMLDivElement>(null);
    const topIndicatorRef = useRef<HTMLDivElement>(null);

    const [scroll, setScroll] = useState<Scroll>({ x: 0, y: 0 });

    // scroll row/column indicators on spreadsheet scroll
    useEffect(() => {
        if (!leftIndicatorRef.current || !topIndicatorRef.current) return;

        leftIndicatorRef.current.scrollTop = scroll.y;
        topIndicatorRef.current.scrollLeft = scroll.x;
    }, [scroll]);

    const onScroll = (scroll: Scroll) => {
        setScroll(scroll);
    };

    // returns cell ID of the clicked cell based on mouse position
    const getCellIdFromMousePosition = useCallback(
        (xMouse: number, yMouse: number) => {
            const container = spreadsheetRef.current;
            if (!container) return undefined;

            const rect = container.getBoundingClientRect();

            const x = xMouse - rect.left + scroll.x;
            const y = yMouse - rect.top + scroll.y;

            const ri = Math.floor(y / CELL_HEIGHT);
            const ci = Math.floor(x / CELL_WIDTH);

            return SpreadsheetUtils.cellCoordsToId({ ri, ci });
        },
        [scroll, spreadsheetRef],
    );

    const onMouseDown = useCallback(
        (event: React.MouseEvent<HTMLDivElement>) => {
            const cellId = getCellIdFromMousePosition(
                event.clientX,
                event.clientY,
            );

            if (!cellId) return;

            // if the formula is focused, meta key is pressed and cell is clicked
            // handle cell reference click and return from the function
            if (isReferencing) {
                return onReferenceClick(cellId);
            }

            selection.setIsSelecting(true);
            selection.select({ start: cellId, end: cellId });

            onClick?.(cellId);
        },
        [
            selection,
            onClick,
            onReferenceClick,
            getCellIdFromMousePosition,
            isReferencing,
        ],
    );

    const onMouseMove = useCallback(
        (event: React.MouseEvent<HTMLDivElement>) => {
            if (!selection.isSelecting || !selection.selection?.start) return;

            const cellId = getCellIdFromMousePosition(
                event.clientX,
                event.clientY,
            );

            if (!cellId) return;

            // keep the original selection start cell
            // and update just the selection end cell
            selection.select({ start: selection.selection.start, end: cellId });
        },
        [selection, getCellIdFromMousePosition],
    );

    const onMouseUp = useCallback(() => {
        selection.setIsSelecting(false);

        // if the user was dragging (copying cells by selecting), call the drag handler
        if (selection.drag) {
            onDragRelease();
        }

        selection.setDrag(false);
    }, [selection, onDragRelease]);

    return (
        <div
            className="relative h-full w-full overflow-hidden outline-none focus:outline-none"
            style={{ paddingLeft: CELL_WIDTH / 3, paddingTop: CELL_HEIGHT }}
            onKeyDown={onKeyDown}
            tabIndex={-1}
            ref={containerRef}
        >
            <Indicators
                leftIndicatorRef={leftIndicatorRef}
                topIndicatorRef={topIndicatorRef}
            />

            <VirtualizedSpreadsheet
                data={data}
                onMouseDown={onMouseDown}
                onMouseMove={onMouseMove}
                onMouseUp={onMouseUp}
                onScroll={onScroll}
            >
                <selection.Selection />
                <reference.Reference />
                <GraphCells />
            </VirtualizedSpreadsheet>
        </div>
    );
};
