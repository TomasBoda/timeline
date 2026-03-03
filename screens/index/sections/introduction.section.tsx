import { cn } from "@/utils/utils";
import { ReactNode } from "react";
import { Badge } from "../components/badge.component";

interface FeatureProps {
    title: ReactNode;
    text: ReactNode;
    video: string;
    className?: string;
}

const Feature = ({ title, text, video, className }: FeatureProps) => {
    return (
        <div
            className={cn(
                "bg-primary/3 w-full rounded-3xl border",
                className ?? "",
            )}
        >
            <div className="w-full p-5 pt-12 pb-5 md:p-10 md:pt-15">
                <h3 className="text-2xl leading-[120%] font-medium tracking-tighter md:text-3xl">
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
        </div>
    );
};

export const IntroductionSection = () => {
    return (
        <div className="flex w-screen flex-col items-center">
            <div className="flex w-full max-w-[1400px] flex-col items-start p-5 pt-20 md:items-center md:p-20">
                <div className="mb-8">
                    <Badge variant="light" label="Meet Timeline" />
                </div>

                <h2 className="text-4xl leading-[110%] font-medium tracking-tighter text-[#181818] md:text-center md:text-5xl">
                    Your data lives in time,
                    <br className="hidden md:block" /> as it was meant to.
                </h2>

                <div className="mt-15 grid w-full grid-cols-1 gap-5 md:mt-20 md:grid-cols-3">
                    <Feature
                        title={
                            <>
                                Let your cells hold
                                <br />
                                their time history.
                            </>
                        }
                        text="Your cells store their time history. Go back and forth and observe how they evolve."
                        video="/assets/feature-01.mp4"
                        //className="border-[rgb(199,222,237)] bg-[rgb(237,247,253)]"
                    />

                    <Feature
                        title={
                            <>
                                Aggregate your data
                                <br />
                                in space and time.
                            </>
                        }
                        text="Calculate aggregates using extended three-dimensional cell ranges."
                        video="/assets/feature-02.mp4"
                        //className="border-[rgb(218,218,244)] bg-[rgb(241,242,252)]"
                    />

                    <Feature
                        title={
                            <>
                                Visualise your data
                                <br />
                                as they evolve in time.
                            </>
                        }
                        text="See how your spreadsheet evolves in time using advanced graphing functions."
                        video="/assets/feature-03.mp4"
                        //className="border-[rgb(203,233,212)] bg-[rgb(235,248,238)]"
                    />
                </div>
            </div>
        </div>
    );
};
