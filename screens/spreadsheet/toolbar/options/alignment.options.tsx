"use client";

import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useSelection } from "@/hooks/useSelection";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { TextAlignCenter, TextAlignEnd, TextAlignStart } from "lucide-react";
import { useMemo } from "react";

export const AlignmentOptions = () => {
    const spreadsheet = useSpreadsheet();
    const selection = useSelection();

    const selectedCells: CellId[] = useMemo(() => {
        if (!selection.normalized?.start || !selection.normalized?.end) {
            return [];
        }

        const cells = SpreadsheetUtils.getSelectedCells(
            SpreadsheetUtils.cellIdToCoords(selection.normalized.start),
            SpreadsheetUtils.cellIdToCoords(selection.normalized.end),
        );

        return cells;
    }, [selection]);

    const alignment = useMemo(() => {
        if (selectedCells.length === 0) return "left";

        const alignments = selectedCells.map(
            (cellId) => spreadsheet.data[cellId]?.align ?? "left",
        );

        return new Set(alignments).size > 1 ? undefined : alignments[0];
    }, [selectedCells, spreadsheet.data]);

    const onAlignmentChange = (value: "left" | "center" | "right") => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { align: value });
        }
    };

    return (
        <>
            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button
                        variant={alignment === "left" ? "secondary" : "ghost"}
                        size="icon-sm"
                        onClick={() => onAlignmentChange("left")}
                    >
                        <TextAlignStart />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Align left</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button
                        variant={alignment === "center" ? "secondary" : "ghost"}
                        size="icon-sm"
                        onClick={() => onAlignmentChange("center")}
                    >
                        <TextAlignCenter />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Align center</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button
                        variant={alignment === "right" ? "secondary" : "ghost"}
                        size="icon-sm"
                        onClick={() => onAlignmentChange("right")}
                    >
                        <TextAlignEnd />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Align right</TooltipContent>
            </Tooltip>
        </>
    );
};
