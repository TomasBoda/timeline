"use client";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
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
import { useDialog } from "@/hooks/useDialog";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import { useStepper } from "@/hooks/useStepper";
import {
    ArrowLeft,
    ArrowRight,
    Bold,
    Clipboard,
    Copy,
    Italic,
    PaintBucket,
    Pause,
    Play,
    RotateCcw,
    Scissors,
    Settings,
    Sigma,
    Square,
    TextAlignCenter,
    TextAlignEnd,
    TextAlignStart,
    Type,
    Underline,
} from "lucide-react";
import { Fragment, useMemo } from "react";
import { useSelection } from "../../../hooks/useSelection";
import { CELL_BACKGROUNDS, CELL_COLORS } from "../spreadsheet.constants";
import { SpreadsheetData } from "../spreadsheet.data";
import { CellId } from "../spreadsheet.model";
import { SpreadsheetUtils } from "../spreadsheet.utils";

const FormulaOptions = () => {
    const dialog = useDialog();

    const onFunctionsClick = () => {
        dialog.open("functions-dialog");
    };

    return (
        <>
            <Button variant="ghost" size="icon-sm" onClick={onFunctionsClick}>
                <Sigma />
            </Button>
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

const StyleOptions = () => {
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
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </>
    );
};

const AlignmentOptions = () => {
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

const SimulationOptions = () => {
    const stepper = useStepper();
    const dialog = useDialog();

    const prevStep = () => {
        stepper.prev();
    };

    const nextStep = () => {
        stepper.next();
    };

    const reset = () => {
        stepper.setStep(0);
    };

    const play = () => {
        stepper.play();
    };

    const pause = () => {
        stepper.pause();
    };

    const stop = () => {
        stepper.stop();
    };

    const onOptionsClick = () => {
        dialog.open("simulation-dialog");
    };

    return (
        <>
            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm" onClick={prevStep}>
                        <ArrowLeft />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Previous step</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        className="shadow-none"
                    >
                        {stepper.step + 1}
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Current step</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm" onClick={nextStep}>
                        <ArrowRight />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Next step</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm" onClick={reset}>
                        <RotateCcw />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Reset</TooltipContent>
            </Tooltip>

            <Separator orientation="vertical" className="mx-2 h-5!" />

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm" onClick={play}>
                        <Play />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Play</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm" onClick={pause}>
                        <Pause />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Pause</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm" onClick={stop}>
                        <Square />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Stop</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={onOptionsClick}
                    >
                        <Settings />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Options</TooltipContent>
            </Tooltip>
        </>
    );
};

export const Options = () => {
    const options = [
        FormulaOptions,
        PasteCopyCutOptions,
        FontOptions,
        StyleOptions,
        AlignmentOptions,
        SimulationOptions,
    ];

    return (
        <div className="flex w-full flex-row items-center p-2">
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
