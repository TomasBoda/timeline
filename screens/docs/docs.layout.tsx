"use client";

import { Logo } from "@/components/logo.component";
import { cn } from "@/utils/utils";
import {
    AtSign,
    BookOpen,
    ChartColumn,
    ChartColumnBig,
    ChartLine,
    Database,
    Folder,
    Hourglass,
    Parentheses,
    Play,
    Sigma,
} from "lucide-react";
import { usePathname } from "next/navigation";
import React from "react";
import { Spacing } from "./docs.components";

interface ItemProps {
    className?: string;
    children?: React.ReactNode;
    selected?: boolean;
    href?: string;
}

const Item = ({ className, children, selected, href }: ItemProps) => (
    <a
        href={href}
        className={cn(
            "hover:bg-muted hover:text-primary text-primary/65 flex w-full cursor-default flex-row items-center gap-2 rounded-md px-2 py-1.5 pr-10 text-sm font-normal transition-colors duration-50",
            selected && "text-primary bg-muted",
            className,
        )}
    >
        {children}
    </a>
);

const PreloadVideos = () => {
    const videos = [
        "/docs/steps.mp4",
        "/docs/play.mp4",
        "/docs/speed.mp4",

        "/docs/projects-01.mp4",
        "/docs/projects-02.mp4",
        "/docs/projects-03.mp4",
        "/docs/projects-04.mp4",

        "/docs/aliases-01.mp4",
        "/docs/aliases-02.mp4",
        "/docs/aliases-03.mp4",

        "/docs/lambdas-01.mp4",
        "/docs/lambdas-02.mp4",

        "/docs/datasets-01.mp4",
        "/docs/datasets-02.mp4",

        "/docs/graphs-01.mp4",
        "/docs/graphs-02.mp4",
        "/docs/graphs-03.mp4",
        "/docs/graphs-04.mp4",

        "/docs/line-chart-01.mp4",
        "/docs/line-chart-02.mp4",
        "/docs/line-chart-03.mp4",

        "/docs/bar-chart-01.mp4",
        "/docs/bar-chart-02.mp4",
    ];

    return (
        <>
            {videos.map((video) => (
                <link
                    rel="preload"
                    href={video}
                    as="video"
                    type="video/mp4"
                    key={video}
                ></link>
            ))}
        </>
    );
};

const DOCUMENTATION = [
    {
        title: "Fundamentals",
        items: [
            {
                icon: BookOpen,
                title: "Introduction",
                href: "/docs",
            },
            {
                icon: Hourglass,
                title: "Built-in time",
                href: "/docs/fundamentals/built-in-time",
            },
            {
                icon: Play,
                title: "Simulation",
                href: "/docs/fundamentals/simulation",
            },
            {
                icon: Sigma,
                title: "Functions",
                href: "/docs/fundamentals/functions",
            },
        ],
    },
    {
        title: "Features",
        items: [
            {
                icon: Folder,
                title: "Projects",
                href: "/docs/features/projects",
            },
            {
                icon: AtSign,
                title: "Aliases",
                href: "/docs/features/aliases",
            },
            {
                icon: Parentheses,
                title: "Lambdas",
                href: "/docs/features/lambdas",
            },
            {
                icon: Database,
                title: "Datasets",
                href: "/docs/features/datasets",
            },
            {
                icon: ChartColumn,
                title: "Graphs",
                href: "/docs/features/graphs",
            },
        ],
    },
    {
        title: "Visualisation",
        items: [
            {
                icon: ChartLine,
                title: "Line charts",
                href: "/docs/visualisation/line-charts",
            },
            {
                icon: ChartColumnBig,
                title: "Bar charts",
                href: "/docs/visualisation/bar-charts",
            },
        ],
    },
];

interface DocsLayoutProps {
    children: React.ReactNode;
}

export default function DocsLayout({ children }: DocsLayoutProps) {
    const pathname = usePathname();

    return (
        <div className="overscroll-disabled flex h-screen w-screen flex-col items-center overflow-y-auto">
            <PreloadVideos />

            <div className="grid w-full max-w-[1400px] grid-cols-[auto_1fr]">
                <div className="scrollbar-hidden sticky top-0 h-screen overflow-y-auto p-20">
                    <div className="flex flex-col items-start">
                        <div className="mb-8 ml-2">
                            <Logo variant="full" href="/" />
                        </div>

                        {DOCUMENTATION.map((section, index) => (
                            <React.Fragment key={section.title}>
                                <div className="text-primary/40 p-2 text-[11px] font-medium">
                                    {section.title.toUpperCase()}
                                </div>

                                {section.items.map((item) => (
                                    <Item
                                        selected={pathname === item.href}
                                        key={item.title}
                                        href={item.href}
                                    >
                                        {item.icon && (
                                            <item.icon className="size-3.5" />
                                        )}
                                        {item.title}
                                    </Item>
                                ))}

                                {index < DOCUMENTATION.length - 1 && (
                                    <>
                                        <Spacing />
                                        <Spacing />
                                    </>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                <div className="w-full p-20 pr-60">{children}</div>
            </div>
        </div>
    );
}
