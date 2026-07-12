import { Button } from "@/components/ui/button";
import { Badge } from "../components/badge.component";
import { ReactNode } from "react";
import { cn } from "@/utils/utils";

interface ExampleProps {
    title: ReactNode;
    text: ReactNode;
    video: string;
    link: string;
    className?: string;
}

const Example = ({ title, text, video, link, className }: ExampleProps) => (
    <a
        href={link}
        className={cn(
            "bg-primary/3 w-full rounded-3xl border",
            className ?? "",
        )}
        target="_blank"
    >
        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr]">
            <div className="aspect-square w-full p-5 pb-0 md:pr-0 md:pb-5">
                <video
                    src={video}
                    className="h-full w-full rounded-2xl border object-cover"
                    autoPlay
                    muted
                    loop
                />
            </div>

            <div className="w-full p-10">
                <h3 className="flex w-full flex-row items-center gap-3 text-2xl leading-[120%] font-medium tracking-tighter md:text-3xl">
                    {title}
                </h3>

                <p className="text-primary/75 mt-2 mb-4 text-lg">{text}</p>

                <Button variant="default" size="lg" className="rounded-full">
                    Try it out
                </Button>
            </div>
        </div>
    </a>
);

export const HeroSection = () => (
    <div className="flex w-full flex-col items-center">
        <div className="flex w-full max-w-[1400px] flex-col items-center p-5 pt-30 md:p-10 md:pt-45 lg:p-20 lg:pt-45">
            <div className="mb-8">
                <Badge variant="light" label="Public Preview" />
            </div>

            <h1 className="text-center text-4xl leading-[110%] font-medium tracking-tighter text-[#181818] md:text-6xl">
                From Static Tables to
                <br className="hidden md:block" /> Dynamic, Time-Aware Data.
            </h1>

            <p className="text-primary/85 mt-4 text-center text-lg">
                Real-world data lives in time, not in static tables.
                <br className="hidden md:block" /> Our spreadsheet understands
                that.
            </p>

            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/spreadsheet">
                <Button size="lg" className="mt-8 rounded-full">
                    Get started
                </Button>
            </a>

            <div className="mt-15 grid w-full grid-cols-1 gap-5 md:mt-20">
                <Example
                    title="Boids Algorithm"
                    text="Observe the emergent phenomena that arise from the flocking behavior of birds."
                    video="/assets/demo-boids.mp4"
                    link="/spreadsheet/c9b53ee9-0f1b-4d5d-a73e-19f0d201e204"
                />

                <Example
                    title="Moving Average Crossover"
                    text="Simulation of the Moving Average Crossover trading strategy."
                    video="/assets/demo-moving-average-crossover.mp4"
                    link="/spreadsheet/e653e57b-9ba9-463d-9f2b-44ddd5a426d3"
                />

                <Example
                    title="Planetary Orbit"
                    text="Physics simulation of planets in the Solar System that uses real astronomical units."
                    video="/assets/demo-planets.mp4"
                    link="/spreadsheet/1fdc6e97-b1fd-4f49-9623-d885dd541199"
                />

                <Example
                    title="Flappy Bird"
                    text="Fully playable Flappy Bird clone, purely inside the spreadsheet environment."
                    video="/assets/demo-flappy-bird.mp4"
                    link="/spreadsheet/1187c0bd-fe59-4efd-9541-622f35587031"
                />

                <Example
                    title="Projectile Motion"
                    text="Physics simulation of shooting cannonballs in a two-dimensional environment."
                    video="/assets/demo-projectile-motion.mp4"
                    link="/spreadsheet/caeb8c68-7b14-4120-ad44-a30c78123a65"
                />
            </div>
        </div>
    </div>
);
