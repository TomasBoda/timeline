"use client";

import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { GraphValue, ValueType } from "@/engine/runtime";
import { useRightSidebar } from "@/hooks/useRightSidebar";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import { useStepper } from "@/hooks/useStepper";
import { useTimelapse } from "@/hooks/useTimelapse";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { compost } from "compostjs";
import { ChartColumn, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const CANVAS_ID = "graph-canvas";

interface GraphCell {
    cellId: CellId;
    value: GraphValue;
}

export const GraphSidebar = () => {
    const rightSidebar = useRightSidebar();
    const spreadsheet = useSpreadsheet();
    const timelapse = useTimelapse();
    const stepper = useStepper();

    const [selectedCellId, setSelectedCellId] = useState<CellId>();

    const graphCells: GraphCell[] = useMemo(() => {
        const graphCells: GraphCell[] = [];

        for (const item in spreadsheet.data) {
            const cellId = item as CellId;
            const value = timelapse.timelapse.get(cellId)?.[stepper.step];

            if (!value || value.type !== ValueType.Graph) continue;

            graphCells.push({
                cellId,
                value: value.value as GraphValue,
            });
        }

        return graphCells;
    }, [spreadsheet.data, timelapse.timelapse, stepper.step]);

    useEffect(() => {
        if (graphCells.length === 0) return;
        setSelectedCellId(graphCells[0].cellId);
    }, [graphCells]);

    useEffect(() => {
        const value = timelapse.timelapse.get(selectedCellId)?.[stepper.step];

        if (!value || value.type !== ValueType.Graph) return;

        const graph = value as GraphValue;

        try {
            compost.render(CANVAS_ID, graph.value);
        } catch (error) {
            const container = document.getElementById(CANVAS_ID);
            if (!container) return;
            container.innerHTML = "";

            console.warn("log:", error.toString());
        }
    }, [selectedCellId, timelapse.timelapse, stepper.step]);

    return (
        <div className="flex h-full w-full flex-col items-start p-5">
            <h2 className="flex w-full flex-row items-center justify-between text-xl font-semibold">
                Visualisation
                <X size={20} onClick={rightSidebar.close} />
            </h2>

            <p className="text-muted-foreground mt-1 mb-3 text-sm font-normal">
                Visualise your time-aware data in real-time using graphs.
            </p>

            {selectedCellId && (
                <Select
                    defaultValue={graphCells[0].cellId}
                    value={selectedCellId}
                    onValueChange={(value) =>
                        setSelectedCellId(value as CellId)
                    }
                >
                    <SelectTrigger className="w-[150px]">
                        <SelectValue placeholder="Select a cell" />
                    </SelectTrigger>
                    <SelectContent>
                        {graphCells.map((cell) => (
                            <SelectItem key={cell.cellId} value={cell.cellId}>
                                {cell.cellId}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            )}

            {selectedCellId && (
                <div className="mt-10 h-full w-full">
                    <div id={CANVAS_ID} className="h-full w-full" />
                </div>
            )}

            {!selectedCellId && (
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
