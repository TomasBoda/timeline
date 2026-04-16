"use client";

import { GraphCells } from "@/components/graph/graph-cell.component";
import { CellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { CellData } from "@/hooks/engine/useCellData";
import { useContainerRef } from "@/hooks/general/useContainerRef";
import { useMetaKey } from "@/hooks/general/useMetaKey";
import { useFormula } from "@/hooks/spreadsheet/useFormula";
import { useReference } from "@/hooks/spreadsheet/useReference";
import { useSelection } from "@/hooks/spreadsheet/useSelection";
import React, { useCallback, useState } from "react";
import { CELL_HEIGHT, CELL_WIDTH } from "./constants";
import { OnKeyDown, RenderCell, Scroll } from "./types";
import { VirtualizedSpreadsheet } from "./virtualized";

interface SpreadsheetWrapperProps {
    data: CellData[];
    renderCell: RenderCell;
    onKeyDown: OnKeyDown;
    onClick: (cellId: CellId) => void;
    onReferenceClick: (cellId: CellId) => void;
    onDragRelease: () => void;
}

/**
 * Component that renders app-specific UI and logic on top of the virtualized spreadsheet
 * such as selection, references and cell indicators
 */
export const SpreadsheetWrapper = ({
    data,
    renderCell,
    onKeyDown,
    onClick,
    onReferenceClick,
    onDragRelease,
}: SpreadsheetWrapperProps) => {
    const selection = useSelection();
    const reference = useReference();
    const formula = useFormula();

    const { Selection } = selection;
    const { Reference } = reference;

    const { isMetaKeyDown } = useMetaKey();
    const { containerRef, spreadsheetRef } = useContainerRef();

    const isReferencing = isMetaKeyDown && formula.isFocused;

    const [scroll, setScroll] = useState<Scroll>({ x: 0, y: 0 });

    const onScroll = useCallback((newScroll: Scroll) => {
        setScroll(newScroll);
    }, []);

    /** Grid starts at (CELL_WIDTH/3, CELL_HEIGHT) inside the scrollable content */
    const getCellIdFromMousePosition = useCallback(
        (xMouse: number, yMouse: number) => {
            const container = spreadsheetRef.current;
            if (!container) return undefined;

            const rect = container.getBoundingClientRect();
            const xContent = scroll.x + (xMouse - rect.left);
            const yContent = scroll.y + (yMouse - rect.top);

            const gridLeft = CELL_WIDTH / 3;
            const gridTop = CELL_HEIGHT;

            if (xContent < gridLeft || yContent < gridTop) return undefined;

            const ri = Math.floor((yContent - gridTop) / CELL_HEIGHT);
            const ci = Math.floor((xContent - gridLeft) / CELL_WIDTH);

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

            onClick(cellId);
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
            onKeyDown={onKeyDown}
            tabIndex={-1}
            ref={containerRef}
        >
            <VirtualizedSpreadsheet
                data={data}
                renderCell={renderCell}
                onMouseDown={onMouseDown}
                onMouseMove={onMouseMove}
                onMouseUp={onMouseUp}
                onScroll={onScroll}
            >
                <Selection />
                <Reference />
                <GraphCells />
            </VirtualizedSpreadsheet>
        </div>
    );
};
