import { Button } from "@/components/ui/button";
import { cn } from "@/utils/utils";
import { ChartNoAxesGantt } from "lucide-react";
import { Header } from "../index/components/header.component";
import { FooterSection } from "../index/sections/footer.section";

export const NotFoundScreen = () => {
    return (
        <div className="landing-geist bg-muted">
            <Header />

            <div className="flex w-screen flex-col items-center">
                <div className="flex w-full max-w-[1400px] flex-col items-center p-5 pt-30 pb-20 md:p-10 md:pt-45 lg:p-20 lg:pt-45">
                    <div className="mb-8 flex flex-row items-center gap-2">
                        <div className="flex h-8 w-8 flex-col items-center justify-center rounded-lg bg-(--selection-border)">
                            <ChartNoAxesGantt
                                className={cn("text-primary size-4.5")}
                                strokeWidth={2}
                                color="white"
                                fill="var(--selection-bg)"
                            />
                        </div>

                        <p className="text-primary bg-primary/5 rounded-lg px-3.5 py-1.5 text-sm font-medium">
                            Page Not Found
                        </p>
                    </div>

                    <h1 className="text-center text-4xl leading-[110%] font-medium tracking-tighter text-[#181818] md:text-6xl">
                        Sorry, this page
                        <br className="hidden md:block" /> does not exist yet.
                    </h1>

                    <p className="text-primary/85 mt-4 text-center text-lg">
                        Please come back later.
                    </p>

                    {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                    <a href="/">
                        <Button size="lg" className="mt-8 rounded-full">
                            Go home
                        </Button>
                    </a>
                </div>
            </div>

            <FooterSection />
        </div>
    );
};
