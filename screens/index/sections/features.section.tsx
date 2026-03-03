import { cn } from "@/utils/utils";
import {
    AtSign,
    Database,
    Folder,
    LucideIcon,
    Parentheses,
} from "lucide-react";
import { ReactNode } from "react";
import { Badge } from "../components/badge.component";

interface FeatureProps {
    title: ReactNode;
    text: ReactNode;
    icon: LucideIcon;
}

const Feature = ({ title, text, ...props }: FeatureProps) => {
    return (
        <div className="bg-primary/3 w-full cursor-default rounded-3xl border p-5 pt-10 md:p-7 md:pt-15">
            <div className="mb-5 flex h-8 w-8 flex-col items-center justify-center rounded-lg bg-(--selection-border)">
                <props.icon
                    className={cn("text-primary size-4.5")}
                    strokeWidth={2}
                    color="white"
                    fill="var(--selection-bg)"
                />
            </div>

            <h3 className="text-2xl leading-[120%] font-medium tracking-tighter">
                {title}
            </h3>

            <p className="text-primary/75 text-md mt-2">{text}</p>
        </div>
    );
};

export const FeaturesSection = () => {
    return (
        <div className="flex w-screen flex-col items-center">
            <div className="flex w-full max-w-[1400px] flex-col items-start p-5 pt-20 pb-10 md:p-20">
                <div className="mb-8">
                    <Badge variant="light" label="Features" />
                </div>

                <h2 className="text-4xl leading-[110%] font-medium tracking-tighter text-[#181818] md:text-5xl">
                    Everything you need,
                    <br className="hidden md:block" /> packed into one platform.
                </h2>

                <div className="mt-15 grid w-full grid-cols-1 gap-5 md:mt-20 md:grid-cols-2">
                    <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
                        <Feature
                            title="Projects"
                            text="Save your projects to the cloud and access them anywhere."
                            icon={Folder}
                        />

                        <Feature
                            title="Datasets"
                            text="Import and use your datasets directly inside the spreadsheet."
                            icon={Database}
                        />

                        <Feature
                            title="Aliases"
                            text="Create named aliases for your cells to reference them easily."
                            icon={AtSign}
                        />

                        <Feature
                            title="Lambdas"
                            text="Define custom reusable functions across your sheets."
                            icon={Parentheses}
                        />
                    </div>

                    <div className="bg-primary/3 hidden w-full rounded-3xl border p-7 md:flex">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/assets/feature.png"
                            className="h-full w-full rounded-2xl border object-cover"
                            alt="feature"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
