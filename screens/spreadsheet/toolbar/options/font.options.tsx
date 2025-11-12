"use client";

import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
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
import { Bold, Italic, Underline } from "lucide-react";
import { useMemo } from "react";

export const FontOptions = () => {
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

    const isBold = useMemo(() => {
        if (selectedCells.length === 0) return false;

        return selectedCells.every(
            (cellId) => spreadsheet.data[cellId]?.bold ?? false,
        );
    }, [selectedCells, spreadsheet.data]);

    const isItalic = useMemo(() => {
        if (selectedCells.length === 0) return false;

        return selectedCells.every(
            (cellId) => spreadsheet.data[cellId]?.italic ?? false,
        );
    }, [selectedCells, spreadsheet.data]);

    const isUnderline = useMemo(() => {
        if (selectedCells.length === 0) return false;

        return selectedCells.every(
            (cellId) => spreadsheet.data[cellId]?.underline ?? false,
        );
    }, [selectedCells, spreadsheet.data]);

    const fontSize = useMemo(() => {
        if (selectedCells.length === 0) return 12;

        const fontSizes = selectedCells.map(
            (cellId) => spreadsheet.data[cellId]?.fontSize ?? 12,
        );

        return new Set(fontSizes).size > 1 ? undefined : fontSizes[0];
    }, [selectedCells, spreadsheet.data]);

    const onBoldClick = () => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { bold: !isBold });
        }
    };

    const onItalicClick = () => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { italic: !isItalic });
        }
    };

    const onUnderlineClick = () => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { underline: !isUnderline });
        }
    };

    const onFontSizeChange = (value: number) => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { fontSize: value });
        }
    };

    return (
        <>
            <Select
                defaultValue={fontSize?.toString() ?? ""}
                value={fontSize?.toString() ?? ""}
                onValueChange={(value) => onFontSizeChange(Number(value))}
            >
                <SelectTrigger
                    size="sm"
                    className="hover:bg-muted w-auto border-none shadow-none transition-colors duration-200"
                >
                    <SelectValue placeholder="Font size">
                        {fontSize?.toString() ?? "12"}
                    </SelectValue>
                </SelectTrigger>

                <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="12">12</SelectItem>
                    <SelectItem value="14">14</SelectItem>
                    <SelectItem value="16">16</SelectItem>
                    <SelectItem value="18">18</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="22">22</SelectItem>
                    <SelectItem value="24">24</SelectItem>
                    <SelectItem value="26">26</SelectItem>
                </SelectContent>
            </Select>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button
                        variant={isBold ? "secondary" : "ghost"}
                        size="icon-sm"
                        onClick={onBoldClick}
                    >
                        <Bold />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Bold</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button
                        variant={isItalic ? "secondary" : "ghost"}
                        size="icon-sm"
                        onClick={onItalicClick}
                    >
                        <Italic />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Italic</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button
                        variant={isUnderline ? "secondary" : "ghost"}
                        size="icon-sm"
                        onClick={onUnderlineClick}
                    >
                        <Underline />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Underline</TooltipContent>
            </Tooltip>
        </>
    );
};
