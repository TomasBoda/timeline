"use client";

import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { ShapeValue, ValueType } from "@/core/spreadsheet-engine/runtime";
import { useEngine } from "@/hooks/engine/useEngine";
import { useSpreadsheet } from "@/hooks/engine/useSpreadsheet";
import { useStepper } from "@/hooks/engine/useStepper";
import { useGraph } from "@/hooks/spreadsheet/useGraph";
import { useSelection } from "@/hooks/spreadsheet/useSelection";
import { useRightSidebar } from "@/hooks/general/useRightSidebar";
// @ts-ignore
import { compost } from "compostjs";
import { ChartColumn, Pin, PinOff, X } from "lucide-react";
import { useEffect, useMemo } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const CANVAS_ID = "graph-canvas";

export const GraphSidebar = () => {
    const rightSidebar = useRightSidebar();
    const engine = useEngine();
    const stepper = useStepper();
    const selection = useSelection();
    const graph = useGraph();
    const { toSheetCellId } = useSpreadsheet();

    // sheet-qualified ID of the selected cell in the active sheet
    const selectedCell = useMemo(() => {
        if (!selection.selectedCell) return undefined;
        return toSheetCellId(selection.selectedCell);
    }, [selection.selectedCell, toSheetCellId]);

    const pin = () => {
        if (!selectedCell) return;

        if (!!graph.pinnedCell) {
            graph.setPinnedCell(undefined);
            return;
        }

        graph.setPinnedCell(selectedCell);
    };

    const graphCell = useMemo(() => {
        return graph.pinnedCell ?? selectedCell;
    }, [graph.pinnedCell, selectedCell]);

    const graphValue = useMemo(() => {
        if (!graphCell) return undefined;
        const value = engine.get(graphCell, stepper.step);
        if (!value) return undefined;

        if (value.type === ValueType.Shape) {
            return (value as ShapeValue).value;
        }

        return undefined;
    }, [graphCell, stepper.step, engine]);

    useEffect(() => {
        if (!rightSidebar.isOpen || !graphValue) return;

        try {
            compost.render(CANVAS_ID, graphValue);
        } catch (error) {
            const container = document.getElementById(CANVAS_ID);
            if (!container) return;
            container.innerHTML = "";
        }
    }, [graphValue, rightSidebar.isOpen]);

    return (
        <div className="flex h-full w-full flex-col items-start p-5">
            <h2 className="flex w-full flex-row items-center gap-2 text-xl font-semibold">
                Visualisation
                {graphCell && (
                    <Badge variant="secondary" className="border-primary/10">
                        {graphCell}
                    </Badge>
                )}
                <div className="flex-1" />
                <div className="flex flex-row items-center">
                    <Button variant="ghost" size="icon-sm" onClick={pin}>
                        {!!graph.pinnedCell ? <PinOff /> : <Pin />}
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={rightSidebar.close}
                    >
                        <X size={20} />
                    </Button>
                </div>
            </h2>

            <p className="text-muted-foreground mt-1 mb-3 text-sm font-normal">
                Visualise your time-aware data in real-time using graphs.
            </p>

            {graphValue && (
                <div className="mt-2 h-full w-full overflow-hidden">
                    <div id={CANVAS_ID} className="h-full w-full" />
                </div>
            )}

            {!graphValue && (
                <div className="flex h-full w-full flex-col items-center justify-center">
                    <Empty>
                        <EmptyHeader>
                            <EmptyMedia variant="icon" className="border">
                                <ChartColumn />
                            </EmptyMedia>
                            <EmptyTitle>No graph data</EmptyTitle>
                            <EmptyDescription>
                                No spreadsheet cells with graph data found.
                                Start by creating a graph cell.
                            </EmptyDescription>
                        </EmptyHeader>
                    </Empty>
                </div>
            )}
        </div>
    );
};
