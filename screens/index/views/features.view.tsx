"use client";

import { EnterAnimation } from "@/components/animations/enter.animation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

interface CardProps {
    className?: string;
    video: string;
    title: ReactNode;
    text: ReactNode;
}

const Card = ({ title, text, video, className }: CardProps) => {
    return (
        <EnterAnimation
            className={cn(
                "bg-muted grid w-full grid-cols-2 items-center rounded-3xl border p-10 pb-0",
                className,
            )}
        >
            <div className="w-full">
                <video
                    src={video}
                    autoPlay
                    muted
                    loop
                    className="w-full rounded-t-2xl border-t border-r border-l"
                />
            </div>

            <div className="flex w-full flex-col items-start justify-center px-20">
                <h3 className="text-5xl leading-[110%] font-medium">{title}</h3>
                <p className="text-primary mt-3 text-xl font-medium"> {text}</p>

                <Button size="lg" className="mt-5 rounded-full">
                    <ArrowRight />
                    Try it out
                </Button>
            </div>
        </EnterAnimation>
    );
};

export const FeaturesView = () => {
    return (
        <div className="w-screen bg-white p-20 pt-5">
            <div className="flex w-full flex-col items-center gap-10">
                <Card
                    video="/assets/videos/preview-01.mov"
                    title={
                        <>
                            Time-aware
                            <br />
                            Self-references.
                        </>
                    }
                    text={
                        <>
                            Utilise self-references to create a
                            <br />
                            time-aware cell that changes in time.
                        </>
                    }
                />

                <Card
                    video="/assets/videos/preview-02.mov"
                    title={
                        <>
                            Time Ranges,
                            <br />
                            Generalized.
                        </>
                    }
                    text={
                        <>
                            Select a time-aware range of cell values
                            <br />
                            from a historical slice in discrete time.
                        </>
                    }
                />

                <Card
                    video="/assets/videos/preview-01.mov"
                    title={
                        <>
                            Three-dimensional
                            <br />
                            Cell Range Objects
                        </>
                    }
                    text={
                        <>
                            Utilise self-references to create a
                            <br />
                            time-aware cell that changes in time.
                        </>
                    }
                />
            </div>
        </div>
    );
};
