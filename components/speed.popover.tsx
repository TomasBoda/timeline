import { useStepper } from "@/hooks/useStepper";
import { PopoverClose } from "@radix-ui/react-popover";
import { ReactNode, useMemo, useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

interface SpeedPopoverProps {
    children?: ReactNode;
}

export const SpeedPopover = ({ children }: SpeedPopoverProps) => {
    const stepper = useStepper();

    const [speed, setSpeed] = useState(stepper.speed.toString());

    const isButtonDisabled = useMemo(() => {
        const value = speed.trim();
        return !/^[1-9]\d*$/.test(value);
    }, [speed]);

    const onUpdateClick = () => {
        stepper.setSpeed(Number(speed));
    };

    return (
        <Popover>
            <PopoverTrigger asChild>{children}</PopoverTrigger>

            <PopoverContent>
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="text-md leading-none font-medium">
                            Play speed
                        </h4>
                        <p className="text-muted-foreground text-sm">
                            Manage the speed of the simulation.
                        </p>
                    </div>

                    <div className="grid grid-cols-3 items-center gap-4">
                        <Label htmlFor="width">Speed</Label>

                        <Input
                            id="width"
                            value={speed}
                            onChange={(e) => setSpeed(e.target.value)}
                            className="col-span-2 h-8"
                        />
                    </div>

                    <PopoverClose asChild>
                        <Button
                            size="sm"
                            disabled={isButtonDisabled}
                            onClick={onUpdateClick}
                            className="rounded-full"
                        >
                            Update
                        </Button>
                    </PopoverClose>
                </div>
            </PopoverContent>
        </Popover>
    );
};
