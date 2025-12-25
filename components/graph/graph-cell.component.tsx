"use client";

import { ShapeType, ValueType } from "@/engine/runtime";
import { DIALOGS, useDialog } from "@/hooks/useDialog";
import { GraphCell as GraphCellType, useGraph } from "@/hooks/useGraph";
import { useStepper } from "@/hooks/useStepper";
import { useTimelapse } from "@/hooks/useTimelapse";
import {
    CELL_HEIGHT,
    CELL_WIDTH,
} from "@/screens/spreadsheet/spreadsheet.constants";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { useEffect } from "react";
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
    const timelapse = useTimelapse();
    const stepper = useStepper();
    const graph = useGraph();
    const dialog = useDialog();

    const startCoords = SpreadsheetUtils.cellIdToCoords(startCell);
    const endCoords = SpreadsheetUtils.cellIdToCoords(endCell);

    const left = startCoords.ci * CELL_WIDTH + 0.5;
    const top = startCoords.ri * CELL_HEIGHT;
    const width = (endCoords.ci - startCoords.ci + 1) * CELL_WIDTH - 1;
    const height = (endCoords.ri - startCoords.ri + 1) * CELL_HEIGHT - 1;

    const elementId = `graph-cell-${cellId}`;
    const value = timelapse.timelapse.get(cellId)?.get(stepper.step);

    useEffect(() => {
        if (!value) return;

        if (value?.type !== ValueType.Shape) return;

        const shape = value.value as ShapeType;

        try {
            compost.render(elementId, shape);
        } catch (error) {
            const container = document.getElementById(elementId);
            if (!container) return;
            container.innerHTML = "";
        }
    }, [value, elementId]);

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

    return (
        <List
            items={graph.graphCells}
            render={(graphCell) => (
                <GraphCell key={graphCell.cellId} {...graphCell} />
            )}
        />
    );
};
