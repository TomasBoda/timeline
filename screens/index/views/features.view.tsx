"use client";

import { EnterAnimation } from "@/components/animations/enter.animation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Box,
    ChevronLeft,
    ChevronRight,
    Layers,
    Square,
    Table,
} from "lucide-react";
import { ReactNode, useState } from "react";

interface FeatureCardProps {
    badge: ReactNode;
    title: ReactNode;
    text: ReactNode;
    image: string;
}

const FeatureCard = ({ badge, title, text, image }: FeatureCardProps) => {
    return (
        <div className="grid w-full grid-cols-2 overflow-hidden rounded-3xl bg-white">
            <div className="bg-muted w-full rounded-3xl border p-10">
                <img src={image} className="w-full rounded-2xl border" />
            </div>

            <EnterAnimation className="flex w-full flex-col items-start justify-center p-15">
                <Badge
                    variant="outline"
                    className="border-none bg-(--selection-bg) px-3 py-1.5 text-(--selection-border)"
                >
                    {badge}
                </Badge>

                <h4 className="mt-3 text-3xl font-bold">{title}</h4>

                <p className="mt-3 text-lg leading-[160%] font-normal">
                    {text}
                </p>

                <Button
                    variant="default"
                    size="lg"
                    className="mt-6 rounded-full"
                >
                    Try it out
                </Button>
            </EnterAnimation>
        </div>
    );
};

export const FeaturesView = () => {
    return (
        <div className="bg-primary-foreground flex w-full flex-col items-center border-b p-20">
            <link rel="preload" as="image" href="/assets/01.png" />
            <link rel="preload" as="image" href="/assets/02.png" />
            <link rel="preload" as="image" href="/assets/03.png" />
            <link rel="preload" as="image" href="/assets/04.png" />

            <div className="flex w-full flex-col items-center">
                <EnterAnimation>
                    <h3 className="text-center text-5xl leading-[110%] font-bold">
                        Build multi-dimensional
                        <br />
                        models with ease
                    </h3>
                </EnterAnimation>

                <EnterAnimation>
                    <p className="text-primary mt-5 text-center text-2xl leading-[140%] font-medium">
                        Select any three-dimensional range of cells in time and
                        space.
                    </p>
                </EnterAnimation>

                <Tabs defaultValue="time-aware-cell" className="mt-10 w-full">
                    <TabsList className="h-auto! w-full rounded-full p-1.5">
                        <TabsTrigger
                            value="time-aware-cell"
                            className="text-md gap-3 rounded-full p-3 shadow-none!"
                        >
                            <Square />
                            Time-aware Cell
                        </TabsTrigger>

                        <TabsTrigger
                            value="time-range"
                            className="text-md gap-3 rounded-full p-3 shadow-none!"
                        >
                            <Layers />
                            Time Range
                        </TabsTrigger>

                        <TabsTrigger
                            value="time-aware-range"
                            className="text-md gap-3 rounded-full p-3 shadow-none!"
                        >
                            <Table />
                            Time-aware Range
                        </TabsTrigger>

                        <TabsTrigger
                            value="three-dimensional-range"
                            className="text-md gap-3 rounded-full p-3 shadow-none!"
                        >
                            <Box />
                            Three-dimensional Range
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent
                        value="time-aware-cell"
                        className="mt-8 w-full"
                    >
                        <FeatureCard
                            badge="Time-aware Cell"
                            title={
                                <>
                                    Select previous
                                    <br />
                                    value of a single cell
                                </>
                            }
                            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                            image="/assets/01.png"
                        />
                    </TabsContent>

                    <TabsContent value="time-range" className="mt-8 w-full">
                        <FeatureCard
                            badge="Time Range"
                            title={
                                <>
                                    Select a range
                                    <br />
                                    of previous values
                                </>
                            }
                            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                            image="/assets/02.png"
                        />
                    </TabsContent>

                    <TabsContent
                        value="time-aware-range"
                        className="mt-8 w-full"
                    >
                        <FeatureCard
                            badge="Time-aware Range"
                            title={
                                <>
                                    Select range of cells
                                    <br />
                                    in previous time step
                                </>
                            }
                            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                            image="/assets/03.png"
                        />
                    </TabsContent>

                    <TabsContent
                        value="three-dimensional-range"
                        className="mt-8 w-full"
                    >
                        <FeatureCard
                            badge="Three-dimensional Range"
                            title={
                                <>
                                    Select a three-dimensional
                                    <br />
                                    range of cells in time & space
                                </>
                            }
                            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                            image="/assets/04.png"
                        />
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
};
