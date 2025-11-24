import { Logo } from "@/components/logo.component";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Twitter } from "lucide-react";

export const FooterView = () => {
    return (
        <div className="w-screen bg-[rgb(17,17,17)] p-20 pt-15 pb-10">
            <div className="flex w-full flex-col items-start">
                <div className="flex w-full flex-row items-end">
                    <div className="flex flex-col items-start">
                        <Logo className="mb-7 size-12" />

                        <p className="text-primary-foreground text-6xl leading-[110%] font-medium">
                            THE NEW ERA
                            <br />
                            SPREADSHEET.
                        </p>
                    </div>
                </div>

                <div className="mt-10 flex w-full flex-row items-center">
                    <a className="text-primary-foreground/70 hover:text-primary-foreground cursor-default px-3 pl-0 text-lg font-normal transition-all">
                        Features
                    </a>

                    <a className="text-primary-foreground/70 hover:text-primary-foreground cursor-default px-3 text-lg font-normal transition-all">
                        About
                    </a>

                    <a className="text-primary-foreground/70 hover:text-primary-foreground cursor-default px-3 text-lg font-normal transition-all">
                        Pricing
                    </a>

                    <a className="text-primary-foreground/70 hover:text-primary-foreground cursor-default px-3 text-lg font-normal transition-all">
                        Docs
                    </a>

                    <a className="text-primary-foreground/70 hover:text-primary-foreground cursor-default px-3 pr-0 text-lg font-normal transition-all">
                        GitHub
                    </a>

                    <div className="flex-1" />

                    <div className="flex flex-row items-center gap-3">
                        <Github color="white" className="size-5" />
                        <Twitter color="white" className="size-5" />
                        <Linkedin color="white" className="size-5" />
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

                <div className="bg-primary-foreground/10 mt-10 mb-7 h-px w-full" />

                <div className="flex w-full flex-row items-center gap-5">
                    <div className="text-primary-foreground/50 text-md">
                        © 2025 TimeSheets. All rights reserved.
                    </div>

                    <div className="flex-1" />

                    <a className="text-primary-foreground/50 text-md cursor-default hover:underline">
                        Privacy Policy
                    </a>

                    <a className="text-primary-foreground/50 text-md cursor-default hover:underline">
                        Terms of Use
                    </a>
                </div>
            </div>
        </div>
    );
};
