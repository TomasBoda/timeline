import { EnterAnimation } from "@/components/animations/enter.animation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const GetStartedView = () => {
    return (
        <div className="flex w-screen flex-col items-center border-t px-25 py-20 pb-0">
            <div className="flex w-full max-w-[1500px] flex-col items-center">
                <EnterAnimation>
                    <h3 className="text-center text-5xl leading-[110%] font-medium">
                        Start{" "}
                        <span className="relative border-[1.5px] border-(--selection-border) bg-(--selection-bg) px-3 pt-1 pb-2">
                            building
                            <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                        </span>{" "}
                        today.
                    </h3>
                </EnterAnimation>

                <EnterAnimation>
                    <p className="text-primary/65 mt-7 text-center text-xl leading-[140%] font-normal">
                        Start building multi-dimensional models and simulations
                        today.
                    </p>
                </EnterAnimation>

                <EnterAnimation>
                    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                    <a href="/spreadsheet">
                        <Button size="lg" className="mt-7 rounded-full">
                            <ArrowRight />
                            Get started
                        </Button>
                    </a>
                </EnterAnimation>

                <EnterAnimation delay={0.3}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/assets/showcase-02.png"
                        alt="Showcase"
                        className="mt-15 w-full max-w-[1500px] rounded-t-2xl border-x border-t"
                    />
                </EnterAnimation>
            </div>
        </div>
    );
};
