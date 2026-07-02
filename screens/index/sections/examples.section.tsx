import { Button } from "@/components/ui/button";
import { cn } from "@/utils/utils";
import { ExternalLink } from "lucide-react";
import { ReactNode } from "react";
import { Badge } from "../components/badge.component";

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
        <div className="w-full p-5 pt-12 pb-5 md:p-10 md:pt-15">
            <h3 className="flex w-full flex-row items-center gap-3 text-2xl leading-[120%] font-medium tracking-tighter md:text-3xl">
                <Button variant="outline" size="icon">
                    <ExternalLink />
                </Button>

                {title}
            </h3>

            <p className="text-primary/75 text-md mt-4">{text}</p>
        </div>

        <div className="w-full p-5">
            <video
                src={video}
                className="w-full rounded-2xl border"
                autoPlay
                muted
                loop
            />
        </div>
    </a>
);

export const ExamplesSection = () => (
    <div className="flex w-full flex-col items-center">
        <div className="flex w-full max-w-[1400px] flex-col items-start p-5 pt-20 md:items-center md:p-20">
            <div className="mb-8">
                <Badge variant="light" label="Live demos" />
            </div>

            <h2 className="text-4xl leading-[110%] font-medium tracking-tighter text-[#181818] md:text-center md:text-5xl">
                Projects made in Timeline
            </h2>

            <div className="mt-15 grid w-full grid-cols-1 gap-5 md:mt-20 md:grid-cols-3">
                <Example
                    title="Boids Algorithm"
                    text="Observe the emergent phenomena that arise from the flocking behavior of birds."
                    video="/assets/demo-boids.mp4"
                    link="/spreadsheet/c9b53ee9-0f1b-4d5d-a73e-19f0d201e204"
                    //className="border-[rgb(199,222,237)] bg-[rgb(237,247,253)]"
                />

                <Example
                    title="Planetary Orbit"
                    text="Physics simulation of planets in the Solar System that uses real astronomical units."
                    video="/assets/demo-planets.mp4"
                    link="/spreadsheet/1fdc6e97-b1fd-4f49-9623-d885dd541199"
                    //className="border-[rgb(218,218,244)] bg-[rgb(241,242,252)]"
                />

                <Example
                    title="Flappy Bird"
                    text="Fully playable Flappy Bird clone, purely inside the spreadsheet environment."
                    video="/assets/demo-flappy-bird.mp4"
                    link="/spreadsheet/1187c0bd-fe59-4efd-9541-622f35587031"
                    //className="border-[rgb(203,233,212)] bg-[rgb(235,248,238)]"
                />
            </div>
        </div>
    </div>
);
