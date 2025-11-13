"use client";

import { EnterAnimation } from "@/components/animations/enter.animation";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export const HeroView = () => {
    return (
        <div className="relative flex h-screen w-screen flex-col items-center border-b">
            <div className="bg-primary-foreground absolute inset-0 h-full w-full bg-[radial-gradient(var(--dot)_1px,transparent_1px)] bg-size-[25px_25px]"></div>

            <div className="z-15 flex h-full w-full flex-col items-center overflow-hidden p-20 pt-40">
                <EnterAnimation delay={0.6}>
                    <div className="bg-sidebar mb-7 flex flex-row items-center gap-2 rounded-full border p-1 pr-3 text-sm leading-[100%] font-medium">
                        <div className="flex flex-row items-center gap-1 rounded-full border border-(--selection-border)/20 bg-(--selection-bg) p-1 px-2 text-xs font-semibold text-(--selection-border)">
                            <div className="h-2 w-2 rounded-full bg-(--selection-border)" />
                            Live now
                        </div>
                        Get started for free
                    </div>
                </EnterAnimation>

                <EnterAnimation>
                    <h1 className="text-primary text-center text-7xl leading-[100%] font-bold tracking-tight!">
                        The{" "}
                        <span className="relative border-[1.5px] border-(--selection-border) bg-(--selection-bg) px-3 pb-2">
                            New Era
                            <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                        </span>{" "}
                        Spreadsheet
                    </h1>
                </EnterAnimation>

                <EnterAnimation>
                    <p className="text-primary mt-8 text-center text-2xl leading-[140%] font-medium">
                        Build multi-dimensional models and simulations using
                        <br />a next-gen spreadsheet, supercharged with built-in
                        time.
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
                                Get started
                            </Button>
                        </a>

                        <Button
                            variant="outline"
                            size="lg"
                            className="rounded-full"
                        >
                            Learn more
                        </Button>
                    </div>
                </EnterAnimation>

                <EnterAnimation delay={0.3}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/assets/showcase-01.png"
                        alt="Showcase"
                        className="mt-20 w-full max-w-[1500px] rounded-2xl border"
                    />
                </EnterAnimation>
            </div>
        </div>
    );
};
