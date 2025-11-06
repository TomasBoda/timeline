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
import { ChartColumn, X } from "lucide-react";
import { useEffect, useMemo } from "react";
import { Badge } from "../ui/badge";

const CANVAS_ID = "graph-canvas";

export const GraphSidebar = () => {
    const rightSidebar = useRightSidebar();
    const timelapse = useTimelapse();
    const stepper = useStepper();
    const selection = useSelection();

    const selectedCell = useMemo(() => {
        if (!selection.selection?.start || !selection.selection?.end)
            return undefined;
        if (selection.selection?.start !== selection.selection?.end)
            return undefined;

        return selection.selection?.start;
    }, [selection.selection?.start, selection.selection?.end]);

    const graphValue = useMemo(() => {
        const value = timelapse.timelapse.get(selectedCell)?.[stepper.step];
        if (!value || value.type !== ValueType.Graph) return undefined;
        return (value as GraphValue).value;
    }, [selectedCell, stepper.step, timelapse.timelapse]);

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
                {selectedCell && (
                    <Badge variant="secondary" className="border-primary/10">
                        {selectedCell}
                    </Badge>
                )}
                <div className="flex-1" />
                <X size={20} onClick={rightSidebar.close} />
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
