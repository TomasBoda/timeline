"use client";

import { Hint } from "@/components/hint.component";
import { SpeedPopover } from "@/components/speed.popover";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { DIALOGS, useDialog } from "@/hooks/useDialog";
import { useSimulation } from "@/hooks/useSimulation";
import { useStepper } from "@/hooks/useStepper";
import {
    ArrowLeft,
    ArrowRight,
    Gauge,
    Pause,
    Play,
    RotateCcw,
    Settings,
    Square,
    Zap,
    ZapOff,
} from "lucide-react";

export const SimulationOptions = () => {
    const stepper = useStepper();
    const dialog = useDialog();
    const simulation = useSimulation();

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
        dialog.open(DIALOGS.SIMULATION);
    };

    return (
        <>
            <div id="tour-steps" className="flex flex-row items-center">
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
                    <Button
                        variant="ghost"
                        size="sm"
                        className="font-mono shadow-none"
                    >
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
            </div>

            <Separator orientation="vertical" className="mx-2 h-5!" />

            <div id="tour-play" className="flex flex-row items-center">
                <Hint label="Play">
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={play}
                        disabled={stepper.isPlaying}
                    >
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

                <SpeedPopover>
                    <Button variant="ghost" size="icon-sm">
                        <Gauge />
                    </Button>
                </SpeedPopover>
            </div>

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
        </>
    );
};
