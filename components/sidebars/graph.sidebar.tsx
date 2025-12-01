"use client";

import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import { GraphValue, ValueType } from "@/engine/runtime";
import { useRightSidebar } from "@/hooks/useRightSidebar";
import { useSelection } from "@/hooks/useSelection";
import { useStepper } from "@/hooks/useStepper";
import { useTimelapse } from "@/hooks/useTimelapse";
import { compost } from "compostjs";
import { ChartColumn, Pin, PinOff, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Badge } from "../ui/badge";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { Button } from "../ui/button";

const CANVAS_ID = "graph-canvas";

export const GraphSidebar = () => {
    const rightSidebar = useRightSidebar();
    const timelapse = useTimelapse();
    const stepper = useStepper();
    const selection = useSelection();

    const [pinnedCell, setPinnedCell] = useState<CellId | undefined>(undefined);

    const selectedCell = useMemo(() => {
        if (!selection.selection?.start || !selection.selection?.end)
            return undefined;
        if (selection.selection?.start !== selection.selection?.end)
            return undefined;

        return selection.selection?.start;
    }, [selection.selection?.start, selection.selection?.end]);

    const pin = () => {
        if (!selectedCell) return;

        if (!!pinnedCell) {
            setPinnedCell(undefined);
            return;
        }

        setPinnedCell(selectedCell);
    };

    const graphCell = useMemo(() => {
        return pinnedCell ?? selectedCell;
    }, [pinnedCell, selectedCell]);

    const graphValue = useMemo(() => {
        const value = timelapse.timelapse.get(graphCell)?.get(stepper.step);
        if (!value || value.type !== ValueType.Graph) return undefined;
        return (value as GraphValue).value;
    }, [graphCell, stepper.step, timelapse.timelapse]);

    useEffect(() => {
        try {
            compost.render(CANVAS_ID, graphValue);
        } catch (error) {
            const container = document.getElementById(CANVAS_ID);
            if (!container) return;
            container.innerHTML = "";

            console.warn("log:", error.toString());
        }
    }, [graphValue]);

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
                        {!!pinnedCell ? <PinOff /> : <Pin />}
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
                <div className="mt-10 h-full w-full">
                    <div id={CANVAS_ID} className="h-full w-full" />
                </div>
            )}

            {!graphValue && (
                <div className="flex h-full w-full flex-col items-center justify-center">
                    <Empty>
                        <EmptyHeader>
                            <EmptyMedia variant="icon">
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
