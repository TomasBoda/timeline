"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useDialog } from "@/hooks/useDialog";
import { useSimulation } from "@/hooks/useSimulation";
import { useStepper } from "@/hooks/useStepper";
import { useTimelapse } from "@/hooks/useTimelapse";
import {
    ArrowLeft,
    ArrowRight,
    Pause,
    Play,
    RotateCcw,
    Settings,
    Square,
    Zap,
    ZapOff,
} from "lucide-react";
import { useMemo } from "react";

export const SimulationOptions = () => {
    const stepper = useStepper();
    const dialog = useDialog();
    const simulation = useSimulation();
    const timelapse = useTimelapse();

    const togglePowerMode = () => {
        if (simulation.powerMode && stepper.step > 0) {
            stepper.setStep(0);
        }

        simulation.setPowerMode(!simulation.powerMode);
    };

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

    const memoryUsageInBytes = useMemo(() => {
        const object = {};

        for (const [cellId, steps] of timelapse.timelapse.entries()) {
            const data = {};
            for (const [step, value] of steps.entries()) data[step] = value;
            object[cellId] = data;
        }

        const bytes = JSON.stringify(object).length * 2;
        return bytes;
    }, [timelapse.timelapse]);

    const memoryUsage = useMemo(() => {
        if (memoryUsageInBytes < 1024) return `${memoryUsageInBytes} B`;
        const kilobytes = memoryUsageInBytes / 1024;
        if (kilobytes < 1024) return `${kilobytes.toFixed(2)} KB`;
        const megabytes = kilobytes / 1024;
        return `${megabytes.toFixed(2)} MB`;
    }, [memoryUsageInBytes]);

    return (
        <>
            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={prevStep}
                        disabled={simulation.powerMode}
                    >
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
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={pause}
                        disabled={!stepper.isPlaying}
                    >
                        <Pause />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Pause</TooltipContent>
            </Tooltip>

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={stop}
                        disabled={!stepper.isPlaying}
                    >
                        <Square />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Stop</TooltipContent>
            </Tooltip>

            <Separator orientation="vertical" className="mx-2 h-5!" />

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={togglePowerMode}
                    >
                        {simulation.powerMode ? <Zap /> : <ZapOff />}
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Power Mode</TooltipContent>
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

            <Separator orientation="vertical" className="mx-2 h-5!" />

            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="font-mono font-normal"
                    >
                        {memoryUsage}
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Memory usage</TooltipContent>
            </Tooltip>
        </>
    );
};
