import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const GetStartedView = () => {
    return (
        <div className="bg-sidebar w-screen border-t p-20 pb-0">
            <div className="flex w-full flex-col items-center">
                <h3 className="text-center text-5xl leading-[110%] font-medium">
                    Start{" "}
                    <span className="relative border-[1.5px] border-(--selection-border) bg-(--selection-bg) px-3 pt-1 pb-2">
                        building
                        <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                    </span>{" "}
                    today.
                </h3>

                <p className="text-primary mt-7 text-center text-xl leading-[140%] font-medium">
                    Get started for free and start building multi-dimensional
                    models.
                </p>

                <Button size="lg" className="mt-7 rounded-full">
                    <ArrowRight />
                    Get started
                </Button>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/assets/showcase-02.png"
                    alt="Showcase"
                    className="mt-15 w-full max-w-[1500px] rounded-t-2xl border-x border-t"
                />
            </div>
        </div>
    );
};
