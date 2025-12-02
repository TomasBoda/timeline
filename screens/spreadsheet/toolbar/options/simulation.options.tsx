"use client";

import { Hint } from "@/components/hint.component";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Value } from "@/engine/runtime";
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
        if (stepper.step > 0) {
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
        const object: { [key: string]: any } = {};

        for (const [cellId, steps] of timelapse.timelapse.entries()) {
            const data: { [key: number]: Value } = {};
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
            <Hint label="Previous step">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={prevStep}
                    disabled={simulation.powerMode}
                >
                    <ArrowLeft />
                </Button>
            </Hint>

            <Hint label="Current step">
                <Button variant="ghost" size="icon-sm" className="shadow-none">
                    {stepper.step + 1}
                </Button>
            </Hint>

            <Hint label="Next step">
                <Button variant="ghost" size="icon-sm" onClick={nextStep}>
                    <ArrowRight />
                </Button>
            </Hint>

            <Hint label="Reset">
                <Button variant="ghost" size="icon-sm" onClick={reset}>
                    <RotateCcw />
                </Button>
            </Hint>

            <Separator orientation="vertical" className="mx-2 h-5!" />

            <Hint label="Play">
                <Button variant="ghost" size="icon-sm" onClick={play}>
                    <Play />
                </Button>
            </Hint>

            <Hint label="Pause">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={pause}
                    disabled={!stepper.isPlaying}
                >
                    <Pause />
                </Button>
            </Hint>

            <Hint label="Stop">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={stop}
                    disabled={!stepper.isPlaying}
                >
                    <Square />
                </Button>
            </Hint>

            <Separator orientation="vertical" className="mx-2 h-5!" />

            <Hint label="Power Mode">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={togglePowerMode}
                >
                    {simulation.powerMode ? <Zap /> : <ZapOff />}
                </Button>
            </Hint>

            <Hint label="Options">
                <Button variant="ghost" size="icon-sm" onClick={onOptionsClick}>
                    <Settings />
                </Button>
            </Hint>

            <Separator orientation="vertical" className="mx-2 h-5!" />

            <Hint label="Memory usage">
                <Button
                    variant="ghost"
                    size="sm"
                    className="font-mono font-normal"
                >
                    {memoryUsage}
                </Button>
            </Hint>
        </>
    );
};
