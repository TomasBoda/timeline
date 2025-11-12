"use client";

import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { Clipboard, Copy, Scissors } from "lucide-react";

export const ClipboardOptions = () => {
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
