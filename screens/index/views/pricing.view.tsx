import { EnterAnimation } from "@/components/animations/enter.animation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const PricingView = () => {
    return (
        <div
            className="bg-sidebar flex scroll-anchor w-screen flex-col items-center border-t"
            id="pricing"
        >
            <div className="flex h-full w-full max-w-[1500px] flex-col items-center overflow-hidden px-5 py-20 md:px-25">
                <EnterAnimation className="hidden md:block">
                    <h1 className="text-primary text-center text-6xl leading-[120%] font-normal tracking-tight">
                        Get{" "}
                        <span className="relative border-[1.5px] border-(--selection-border) bg-(--selection-bg) px-3 pt-0 pb-0">
                            started
                            <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                        </span>{" "}
                        for free
                        <span className="text-(--selection-border)">.</span>
                    </h1>
                </EnterAnimation>

                <EnterAnimation className="block md:hidden">
                    <h1 className="text-primary text-center text-4xl leading-[120%] font-normal tracking-tight">
                        Get started for free
                        <span className="text-(--selection-border)">.</span>
                    </h1>
                </EnterAnimation>

                <EnterAnimation>
                    <p className="text-primary mt-6 text-center text-xl leading-[140%] font-normal md:mt-8 md:text-2xl">
                        Timeline is currently in free public preview.{" "}
                        <br className="hidden md:block" />
                        Start exploring and building the platform for free
                        today.
                    </p>
                </EnterAnimation>

                <EnterAnimation className="mt-8 md:mt-12">
                    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                    <a href="/spreadsheet">
                        <Button
                            variant="default"
                            size="lg"
                            className="rounded-full"
                        >
                            <ArrowRight />
                            Get started
                        </Button>
                    </a>
                </EnterAnimation>
            </div>
        </div>
    );
};
