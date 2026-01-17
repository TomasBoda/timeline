import { EnterAnimation } from "@/components/animations/enter.animation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const HeroView = () => {
    return (
        <div className="flex w-screen flex-col items-center">
            <div className="flex h-full w-full max-w-[1500px] flex-col items-center overflow-hidden px-5 py-20 pt-30 pb-0 md:px-25 md:pt-40">
                <EnterAnimation delay={0.6}>
                    <div className="bg-sidebar mb-6 flex flex-row items-center gap-2 rounded-full border p-1 pr-3 text-sm leading-[100%] font-medium">
                        <div className="flex flex-row items-center gap-1 rounded-full border border-(--selection-border)/20 bg-(--selection-bg) p-1 px-2 text-xs font-semibold text-(--selection-border)">
                            <div className="h-2 w-2 rounded-full bg-(--selection-border)" />
                            Live now
                        </div>
                        {/* Get started for free */}
                        Free public preview
                    </div>
                </EnterAnimation>

                <EnterAnimation className="hidden md:block">
                    <h1 className="text-primary text-center text-7xl leading-[120%] font-normal tracking-tight">
                        From static tables to
                        <br />
                        dynamic,{" "}
                        <span className="relative border-[1.5px] border-(--selection-border) bg-(--selection-bg) px-3 pt-0 pb-0">
                            time-aware
                            <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                        </span>{" "}
                        models
                        <span className="text-(--selection-border)">.</span>
                    </h1>
                </EnterAnimation>

                <EnterAnimation className="block md:hidden">
                    <h1 className="text-primary text-center text-4xl leading-[120%] font-normal tracking-tight">
                        From static tables to dynamic, time-aware models
                        <span className="text-(--selection-border)">.</span>
                    </h1>
                </EnterAnimation>

                <EnterAnimation>
                    <p className="text-primary mt-8 text-center text-lg leading-[140%] font-normal md:text-2xl">
                        Build dynamic, time-aware models and simulations
                        directly in the spreadsheet.
                    </p>
                </EnterAnimation>

                <EnterAnimation>
                    <div className="mt-9 flex flex-row items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                        <a href="/spreadsheet">
                            <Button
                                variant="default"
                                size="lg"
                                className="rounded-full"
                            >
                                <ArrowRight />
                                Start building
                            </Button>
                        </a>

                        <a href="/use-cases">
                            <Button
                                variant="outline"
                                size="lg"
                                className="rounded-full"
                            >
                                Learn more
                            </Button>
                        </a>
                    </div>
                </EnterAnimation>

                <EnterAnimation delay={0.3}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/assets/showcase-01.png"
                        alt="Showcase"
                        className="mt-15 w-full max-w-[1500px] rounded-lg rounded-b-none border border-b-0 md:mt-20 md:rounded-2xl md:rounded-b-none"
                    />
                </EnterAnimation>
            </div>
        </div>
    );
};
