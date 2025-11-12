"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useDialog } from "@/hooks/useDialog";
import { useStepper } from "@/hooks/useStepper";
import {
    ArrowLeft,
    ArrowRight,
    Pause,
    Play,
    RotateCcw,
    Settings,
    Square,
} from "lucide-react";

export const SimulationOptions = () => {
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
