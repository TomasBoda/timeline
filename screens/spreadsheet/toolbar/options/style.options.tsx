"use client";

import { Hint } from "@/components/hint.component";
import { List } from "@/components/list.component";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSelection } from "@/hooks/spreadsheet/useSelection";
import {
    CELL_BACKGROUNDS,
    CELL_COLORS,
} from "@/screens/spreadsheet/spreadsheet.constants";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { PaintBucket, Type } from "lucide-react";
import { useMemo } from "react";

export const StyleOptions = () => {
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

    const onColorChange = (value: string) => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { color: value });
        }
    };

    const onBackgroundChange = (value: string) => {
        for (const cellId of selectedCells) {
            SpreadsheetData.update(cellId, { background: value });
        }
    };

    return (
        <>
            <DropdownMenu>
                <Hint label="Text color">
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon-sm"
                            className="focus-visible:ring-0"
                        >
                            <Type />
                        </Button>
                    </DropdownMenuTrigger>
                </Hint>

                <DropdownMenuContent>
                    <List
                        items={CELL_COLORS}
                        render={(color) => (
                            <DropdownMenuItem
                                onClick={() => onColorChange(color.value)}
                                key={color.value}
                            >
                                <div
                                    className="h-4 w-4 rounded-full"
                                    style={{
                                        backgroundColor: color.value,
                                        border: color.border
                                            ? `1px solid ${color.border}`
                                            : "none",
                                    }}
                                />
                                {color.label}
                            </DropdownMenuItem>
                        )}
                    />
                </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
                <Hint label="Cell color">
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon-sm"
                            className="focus-visible:ring-0"
                        >
                            <PaintBucket />
                        </Button>
                    </DropdownMenuTrigger>
                </Hint>

                <DropdownMenuContent>
                    <List
                        items={CELL_BACKGROUNDS}
                        render={(background) => (
                            <DropdownMenuItem
                                onClick={() =>
                                    onBackgroundChange(background.value)
                                }
                                key={background.value}
                            >
                                <div
                                    className="h-4 w-4 rounded-full"
                                    style={{
                                        backgroundColor: background.value,
                                        border: background.border
                                            ? `1px solid ${background.border}`
                                            : "none",
                                    }}
                                />
                                {background.label}
                            </DropdownMenuItem>
                        )}
                    />
                </DropdownMenuContent>
            </DropdownMenu>
        </>
    );
};
