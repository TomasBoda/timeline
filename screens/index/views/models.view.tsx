import { EnterAnimation } from "@/components/animations/enter.animation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ModelCardProps {
    className?: string;
    title?: ReactNode;
    text?: ReactNode;
}

const ModelCard = ({ title, text, className }: ModelCardProps) => {
    return (
        <div
            className={cn(
                "bg-sidebar flex cursor-default flex-col items-start justify-end rounded-xl border p-7",
                className,
            )}
        >
            <h3 className="text-2xl font-medium">{title}</h3>
            <p className="text-md text-primary/65 mt-2 font-normal">{text}</p>

            <Button variant="outline" className="mt-5 rounded-full border">
                Try it out
            </Button>
        </div>
    );
};

export const ModelsView = () => {
    return (
        <div className="flex w-screen flex-col items-center bg-white px-25 py-20">
            <div className="flex w-full max-w-[1500px] flex-col items-center">
                <EnterAnimation>
                    <h3 className="text-center text-5xl leading-[110%] font-medium">
                        Explore what we&apos;ve
                        <br />
                        built in the spreadsheet.
                    </h3>
                </EnterAnimation>

                <EnterAnimation>
                    <p className="text-primary/65 mt-5 text-center text-xl leading-[140%] font-normal">
                        Browse through our list of models built using the
                        spreadsheet.
                    </p>
                </EnterAnimation>

                <div className="mt-15 grid w-full grid-cols-6 grid-rows-6 gap-5">
                    <ModelCard
                        title="Flappy Bird"
                        text="Fully functional Flappy Bird game using the built-in time and keyboard keystrokes."
                        className="col-span-2 row-span-4"
                    />

                    <ModelCard
                        title="Cannonball"
                        text="Physics simulation of shooting cannonballs."
                        className="col-span-2 col-start-1 row-span-2 row-start-5 border-(--selection-border) bg-(--selection-bg)"
                    />

                    <ModelCard
                        title="Running Race"
                        text="Agent-based modeling simulation of a running race competition."
                        className="col-span-2 col-start-3 row-span-3 row-start-1 border-(--selection-border) bg-(--selection-bg)"
                    />

                    <ModelCard
                        title="Flappy Bird"
                        text="Fully functional Flappy Bird game using the built-in time and keyboard keystrokes."
                        className="col-span-2 col-start-3 row-span-3 row-start-4"
                    />

                    <ModelCard
                        title="Cannonball"
                        text="Physics simulation of shooting cannonballs."
                        className="col-span-2 col-start-5 row-span-2 row-start-1"
                    />

                    <ModelCard
                        title="Running Race"
                        text="Agent-based modeling simulation of a running race competition."
                        className="col-span-2 col-start-5 row-span-4 row-start-3"
                    />
                </div>
            </div>
        </div>
    );
};
