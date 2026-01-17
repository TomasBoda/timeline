import { Button } from "@/components/ui/button";
import {
    ArrowRight,
    ChartNoAxesGantt,
    Github,
    Linkedin,
    Twitter,
} from "lucide-react";

export const Footer = () => {
    return (
        <div className="flex w-screen flex-col items-center bg-[rgb(17,17,17)] px-5 pt-10 pb-15 md:p-25 md:pt-20">
            <div className="flex w-full max-w-[1500px] flex-col items-start">
                <div className="flex w-full flex-row items-end">
                    <div className="flex flex-col items-start">
                        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                        <a href="/" className="cursor-default">
                            <ChartNoAxesGantt
                                className="text-primary mb-7 size-13"
                                strokeWidth={2}
                                color="var(--selection-border)"
                                fill="var(--selection-bg)"
                            />
                        </a>

                        <p className="text-primary-foreground text-4xl leading-[110%] font-medium md:text-6xl">
                            THE NEW ERA
                            <br />
                            SPREADSHEET.
                        </p>
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-start gap-1 md:w-full md:flex-row md:items-center md:gap-0">
                    <a
                        href="/use-cases"
                        className="text-primary-foreground/60 hover:text-primary-foreground cursor-default pl-0 text-lg font-normal transition-all md:px-3"
                    >
                        Use Cases
                    </a>

                    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                    <a
                        href="/#pricing"
                        className="text-primary-foreground/60 hover:text-primary-foreground cursor-default text-lg font-normal transition-all md:px-3"
                    >
                        Pricing
                    </a>

                    <a
                        href="/docs"
                        className="text-primary-foreground/60 hover:text-primary-foreground cursor-default text-lg font-normal transition-all md:px-3"
                    >
                        Docs
                    </a>

                    <div className="flex-1" />

                    <div className="flex flex-row items-center gap-4 pt-5 md:pt-0">
                        <a
                            href="https://github.com/TomasBoda"
                            target="_blank"
                            className="cursor-default"
                        >
                            <Github
                                color="var(--primary-foreground)"
                                className="size-5"
                                strokeWidth={1.5}
                            />
                        </a>

                        <a
                            href="https://x.com/tomas_boda"
                            target="_blank"
                            className="cursor-default"
                        >
                            <Twitter
                                color="var(--primary-foreground)"
                                className="size-5"
                                strokeWidth={1.5}
                            />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/boda-tomas/"
                            target="_blank"
                            className="cursor-default"
                        >
                            <Linkedin
                                color="var(--primary-foreground)"
                                className="size-5"
                                strokeWidth={1.5}
                            />
                        </a>
                    </div>
                </div>

                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/spreadsheet">
                    <Button
                        variant="outline"
                        size="lg"
                        className="mt-10 rounded-full"
                    >
                        <ArrowRight />
                        Get started
                    </Button>
                </a>

                <div className="bg-primary-foreground/10 mt-10 mb-10 h-px w-full" />

                <div className="flex w-full flex-col items-start justify-between gap-3 md:flex-row md:items-center">
                    <div className="text-primary-foreground/60 text-md cursor-default">
                        © 2026 Timeline. All rights reserved.
                    </div>

                    <div className="text-primary-foreground/60 text-md cursor-default">
                        Made by{" "}
                        <a
                            href="https://tomasboda.com"
                            target="_blank"
                            className="cursor-default underline-offset-2 hover:underline"
                        >
                            Tomas Boda
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};
