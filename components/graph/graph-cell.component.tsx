"use client";

import { CELL_HEIGHT, CELL_WIDTH } from "@/core/rendering-engine";
import { ShapeType, ValueType } from "@/core/spreadsheet-engine/runtime";
import { SpreadsheetUtils } from "@/core/utils";
import { useEngine } from "@/hooks/engine/useEngine";
import { useSpreadsheet } from "@/hooks/engine/useSpreadsheet";
import { useStepper } from "@/hooks/engine/useStepper";
import {
    GraphCell as GraphCellType,
    useGraph,
} from "@/hooks/spreadsheet/useGraph";
import { DIALOGS, useDialog } from "@/hooks/general/useDialog";
import { useEffect, useMemo } from "react";
// @ts-ignore
import { compost } from "compostjs";
import { Settings2, Trash2 } from "lucide-react";
import { List } from "../list.component";
import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuTrigger,
} from "../ui/context-menu";

const GraphCell = ({
    id,
    cellId,
    title,
    startCell,
    endCell,
}: GraphCellType) => {
    const engine = useEngine();
    const stepper = useStepper();
    const graph = useGraph();
    const dialog = useDialog();

    const elementId = `graph-cell-${id}`;

    const { left, top, width, height } = useMemo(() => {
        const startCoords = SpreadsheetUtils.cellIdToCoords(startCell);
        const endCoords = SpreadsheetUtils.cellIdToCoords(endCell);

        const left = startCoords.ci * CELL_WIDTH + 0.5;
        const top = startCoords.ri * CELL_HEIGHT;
        const width = (endCoords.ci - startCoords.ci + 1) * CELL_WIDTH - 1;
        const height = (endCoords.ri - startCoords.ri + 1) * CELL_HEIGHT - 1;

        return { left, top, width, height };
    }, [startCell, endCell]);

    const value = useMemo(() => {
        return engine.get(cellId, stepper.step);
    }, [engine, cellId, stepper.step]);

    useEffect(() => {
        if (!value || value?.type !== ValueType.Shape) return;

        const shape = value.value as ShapeType;

        try {
            compost.render(elementId, shape);
        } catch (error) {
            const container = document.getElementById(elementId);
            if (!container) return;
            container.innerHTML = "";
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);

    const onEditClick = () => {
        dialog.open(DIALOGS.GRAPH, { id });
    };

    const onRemoveClick = () => {
        graph.remove(id);
    };

    return (
        <ContextMenu>
            <ContextMenuTrigger>
                <div
                    key={cellId}
                    style={{ left, top, width, height }}
                    className="absolute z-100 flex flex-col bg-white select-none"
                >
                    <h3 className="p-3 text-sm font-medium">{title}</h3>
                    <div id={elementId} className="flex-1" />
                </div>
            </ContextMenuTrigger>

            <ContextMenuContent>
                <ContextMenuItem onClick={onEditClick}>
                    <Settings2 />
                    Edit
                </ContextMenuItem>

                <ContextMenuItem onClick={onRemoveClick}>
                    <Trash2 />
                    Remove
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    );
};

export const GraphCells = () => {
    const graph = useGraph();
    const { activeSheet } = useSpreadsheet();

    // only graphs placed on the active sheet are rendered
    const graphCells = useMemo(
        () =>
            graph.graphCells.filter(
                (graphCell) => graphCell.sheet === activeSheet,
            ),
        [graph.graphCells, activeSheet],
    );

    return (
        <List
            items={graphCells}
            render={(graphCell) => (
                <GraphCell key={graphCell.id} {...graphCell} />
            )}
        />
    );
};
