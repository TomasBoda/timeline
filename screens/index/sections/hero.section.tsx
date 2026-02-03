import { Button } from "@/components/ui/button";
import { Badge } from "../components/badge.component";

export const HeroSection = () => {
    return (
        <div className="flex w-screen flex-col items-center">
            <div className="flex w-full max-w-[1400px] flex-col items-center p-5 pt-30 md:p-10 md:pt-45 lg:p-20 lg:pt-45">
                <div className="mb-8">
                    <Badge variant="light" label="Free in Public Preview" />
                </div>

                <h1 className="text-center text-4xl leading-[110%] font-medium tracking-tighter text-[#181818] md:text-6xl">
                    From Static Tables to
                    <br className="hidden md:block" /> Dynamic, Time-Aware Data.
                </h1>

                <p className="text-primary/85 mt-4 text-center text-lg">
                    Real-world data lives in time, not in static tables.
                    <br className="hidden md:block" /> Our spreadsheet
                    understands that.
                </p>

                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/spreadsheet">
                    <Button size="lg" className="mt-8 rounded-full">
                        Start for free
                    </Button>
                </a>

                <p className="text-primary/85 text-md mt-4 text-center">
                    No credit card required.
                </p>

                <div className="bg-primary/3 mt-15 hidden w-full rounded-3xl border md:flex md:p-15">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/assets/showcase-hero.png"
                        alt="Showcase"
                        className="w-full max-w-[1500px] rounded-xl border"
                    />
                </div>

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/assets/showcase-hero-small.png"
                    alt="Showcase"
                    className="mt-10 flex w-full rounded-xl border md:hidden"
                />
            </div>
        </div>
    );
};
