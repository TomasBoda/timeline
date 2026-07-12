import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Badge } from "../components/badge.component";

export const GetStartedSection = () => (
    <div className="flex w-full flex-col items-center">
        <div className="flex w-full max-w-[1400px] flex-col items-center p-5 md:p-20">
            <div className="bg-primary/98 flex w-full flex-col items-center rounded-3xl p-10 md:p-20">
                <div className="mb-8">
                    <Badge variant="dark" label="Try it out" />
                </div>

                <h2 className="text-primary-foreground text-center text-3xl leading-[110%] font-medium tracking-tighter md:text-5xl">
                    Start Building Your
                    <br className="hidden md:block" /> Time-Aware Models Today.
                </h2>

                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/spreadsheet">
                    <Button
                        variant="outline"
                        size="lg"
                        className="mt-10 rounded-full"
                    >
                        Get started
                        <ArrowRight />
                    </Button>
                </a>
            </div>
        </div>
    </div>
);
