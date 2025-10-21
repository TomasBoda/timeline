"use client";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useSelection } from "@/hooks/useSelection";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import {
    Bold,
    Clipboard,
    Copy,
    Italic,
    PaintBucket,
    Play,
    Redo2,
    Scissors,
    SquareDashed,
    TextAlignCenter,
    TextAlignEnd,
    TextAlignStart,
    Type,
    Underline,
    Undo2,
} from "lucide-react";
import { Fragment, useMemo } from "react";
import { CELL_BACKGROUNDS, CELL_COLORS } from "../spreadsheet.constants";
import { SpreadsheetData } from "../spreadsheet.data";
import { SpreadsheetUtils } from "../spreadsheet.utils";

const UndoRedoOptions = () => {
    return (
        <>
            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                        <Undo2 />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Undo</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                        <Redo2 />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Redo</TooltipContent>
            </Tooltip>
        </>
    );
};

const PasteCopyCutOptions = () => {
    return (
        <>
            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                        <Clipboard />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Paste</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                        <Copy />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Copy</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                        <Scissors className="rotate-270" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Cut</TooltipContent>
            </Tooltip>
        </>
    );
};

const FontOptions = () => {
    const selection = useSelection();
    const spreadsheet = useSpreadsheet();

    const selectedCell = useMemo(() => {
        return SpreadsheetUtils.cellCoordsToId(selection.selectedCells.start);
    }, [selection.selectedCells]);

    const isBold = useMemo(() => {
        return spreadsheet.data[selectedCell]?.bold ?? false;
    }, [spreadsheet.data, selectedCell]);

    const isItalic = useMemo(() => {
        return spreadsheet.data[selectedCell]?.italic ?? false;
    }, [spreadsheet.data, selectedCell]);

    const isUnderline = useMemo(() => {
        return spreadsheet.data[selectedCell]?.underline ?? false;
    }, [spreadsheet.data, selectedCell]);

    const fontSize = useMemo(() => {
        return spreadsheet.data[selectedCell]?.fontSize ?? 12;
    }, [spreadsheet.data, selectedCell]);

    const onBoldClick = () => {
        SpreadsheetData.update(selectedCell, { bold: !isBold });
    };

    const onItalicClick = () => {
        SpreadsheetData.update(selectedCell, { italic: !isItalic });
    };

    const onUnderlineClick = () => {
        SpreadsheetData.update(selectedCell, { underline: !isUnderline });
    };

    const onFontSizeChange = (value: string) => {
        SpreadsheetData.update(selectedCell, { fontSize: Number(value) });
    };

    return (
        <>
            <Select
                defaultValue={fontSize?.toString() ?? "12"}
                value={fontSize?.toString() ?? "12"}
                onValueChange={onFontSizeChange}
            >
                <SelectTrigger
                    size="sm"
                    className="w-auto border-none shadow-none hover:bg-muted transition-colors duration-200"
                >
                    <SelectValue placeholder="Font size" />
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

const StyleOptions = () => {
    const selection = useSelection();

    const selectedCell = useMemo(() => {
        return SpreadsheetUtils.cellCoordsToId(selection.selectedCells.start);
    }, [selection.selectedCells]);

    const onColorChange = (value: string) => {
        SpreadsheetData.update(selectedCell, { color: value });
    };

    const onBackgroundChange = (value: string) => {
        SpreadsheetData.update(selectedCell, {
            background: value === "transparent" ? undefined : value,
        });
    };

    return (
        <>
            <DropdownMenu>
                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                className="focus-visible:ring-0"
                            >
                                <Type />
                            </Button>
                        </DropdownMenuTrigger>
                    </TooltipTrigger>
                    <TooltipContent>Text color</TooltipContent>
                </Tooltip>

                <DropdownMenuContent>
                    {CELL_COLORS.map((color) => (
                        <DropdownMenuItem
                            onClick={() => onColorChange(color.value)}
                            key={color.value}
                        >
                            <div
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: color.value }}
                            />
                            {color.label}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                className="focus-visible:ring-0"
                            >
                                <PaintBucket />
                            </Button>
                        </DropdownMenuTrigger>
                    </TooltipTrigger>
                    <TooltipContent>Cell color</TooltipContent>
                </Tooltip>

                <DropdownMenuContent>
                    {CELL_BACKGROUNDS.map((background) => (
                        <DropdownMenuItem
                            onClick={() => onBackgroundChange(background.value)}
                            key={background.value}
                        >
                            <div
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: background.value }}
                            />
                            {background.label}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                className="focus-visible:ring-0"
                            >
                                <SquareDashed />
                            </Button>
                        </DropdownMenuTrigger>
                    </TooltipTrigger>
                    <TooltipContent>Border</TooltipContent>
                </Tooltip>

                <DropdownMenuContent>
                    <DropdownMenuItem>Bottom border</DropdownMenuItem>
                    <DropdownMenuItem>Top border</DropdownMenuItem>
                    <DropdownMenuItem>Left border</DropdownMenuItem>
                    <DropdownMenuItem>Right border</DropdownMenuItem>

                    <DropdownMenuSeparator />

                    <DropdownMenuItem>No border</DropdownMenuItem>
                    <DropdownMenuItem>All borders</DropdownMenuItem>
                    <DropdownMenuItem>Outside borders</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </>
    );
};

const AlignmentOptions = () => {
    return (
        <>
            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                        <TextAlignStart />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Align left</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                        <TextAlignCenter />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Align center</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                        <TextAlignEnd />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Align right</TooltipContent>
            </Tooltip>
        </>
    );
};

const SimulationOptions = () => {
    return (
        <>
            {/* <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                        <ArrowLeft />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Previous step</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                        <ArrowRight />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Next step</TooltipContent>
            </Tooltip> */}

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm">
                        <Play />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Start simulation</TooltipContent>
            </Tooltip>
        </>
    );
};

export const Options = () => {
    const options = [
        UndoRedoOptions,
        PasteCopyCutOptions,
        FontOptions,
        StyleOptions,
        AlignmentOptions,
        SimulationOptions,
    ];

    return (
        <div className="w-full flex flex-row items-center p-2">
            {options.map((Option, index) => (
                <Fragment key={index}>
                    <Option />
                    {index < options.length - 1 && (
                        <Separator
                            orientation="vertical"
                            className="mx-2 h-5!"
                        />
                    )}
                </Fragment>
            ))}
        </div>
    );
};
