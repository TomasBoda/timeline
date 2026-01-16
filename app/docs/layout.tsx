import { Logo } from "@/components/logo.component";
import { cn } from "@/lib/utils";
import { Utils } from "@/utils/utils";
import {
    AtSign,
    BookOpen,
    ChartColumn,
    ChartColumnBig,
    ChartLine,
    ChartPie,
    Database,
    Folder,
    Hammer,
    Hourglass,
    Parentheses,
    Play,
    Sigma,
    SquareFunction,
} from "lucide-react";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
    title: "Documentation | Timeline",
};

interface TypographyProps {
    className?: string;
    children?: React.ReactNode;
}

export const Heading1 = ({ className, children }: TypographyProps) => {
    return (
        <h2 className={cn("text-3xl font-semibold", className)}>{children}</h2>
    );
};

export const Heading2 = ({ className, children }: TypographyProps) => {
    return (
        <h3 className={cn("text-xl font-semibold", className)}>{children}</h3>
    );
};

export const Heading3 = ({ className, children }: TypographyProps) => {
    return (
        <h4 className={cn("text-lg font-semibold", className)}>{children}</h4>
    );
};

export const Heading4 = ({ className, children }: TypographyProps) => {
    return (
        <h4 className={cn("text-sm font-semibold", className)}>{children}</h4>
    );
};

export const Paragraph = ({ className, children }: TypographyProps) => {
    return (
        <p className={cn("text-md leading-[160%] font-normal", className)}>
            {children}
        </p>
    );
};

export const CodeBlock = ({
    className,
    children,
    code,
}: TypographyProps & { code: string }) => {
    return (
        <pre
            className={cn(
                "bg-sidebar w-full rounded-md border px-4 py-3",
                className,
            )}
        >
            <code
                className={cn("font-mono text-sm font-medium", className)}
                dangerouslySetInnerHTML={{ __html: Utils.highlight(code) }}
            />
        </pre>
    );
};

export const Highlighted = ({
    className,
    children,
    code,
}: TypographyProps & { code: string }) => {
    return (
        <span
            className={cn("font-mono font-medium", className)}
            dangerouslySetInnerHTML={{ __html: Utils.highlight(code) }}
        />
    );
};

export const Item = ({
    className,
    children,
    selected,
    href,
}: TypographyProps & { href?: string; selected?: boolean }) => {
    return (
        <a
            className={cn(
                "hover:bg-muted hover:text-primary text-primary/65 flex w-full cursor-default flex-row items-center gap-2 rounded-md px-2 py-1.5 pr-3 text-sm font-normal",
                selected && "text-primary",
                className,
            )}
            href={href}
        >
            {children}
        </a>
    );
};

export const Spacing = ({ className, children }: TypographyProps) => {
    return <div className={cn("h-3", className)}>{children}</div>;
};

export const Video = ({ src }: { src: string }) => {
    return (
        <video
            src={src}
            autoPlay={false}
            muted
            loop
            controls={true}
            className="w-full rounded-lg border"
        />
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
        title: "Language",
        items: [
            {
                icon: Sigma,
                title: "Language syntax",
                href: "/docs/language/syntax",
            },
            {
                icon: Hammer,
                title: "Basic constructs",
                href: "/docs/language/constructs",
            },
            {
                icon: SquareFunction,
                title: "Supported functions",
                href: "/docs/language/functions",
            },
        ],
    },
    {
        title: "Visualisation",
        items: [
            {
                icon: ChartPie,
                title: "Introduction",
                href: "/docs/visualisation/introduction",
            },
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

interface DocsLayoutProps {
    children: React.ReactNode;
}

export default async function DocsLayout({ children }: DocsLayoutProps) {
    return (
        <div className="overscroll-disabled flex h-screen w-screen flex-col items-center overflow-y-auto">
            <PreloadVideos />

            <div className="grid w-full max-w-[1550px] grid-cols-[auto_1fr]">
                <div className="scrollbar-hidden sticky top-0 h-screen overflow-y-auto p-20">
                    <div className="flex flex-col items-start">
                        <Logo className="mb-8 ml-2" />

                        {DOCUMENTATION.map((section, index) => (
                            <React.Fragment key={section.title}>
                                <div className="text-primary/40 p-2 text-[11px] font-medium">
                                    {section.title.toUpperCase()}
                                </div>

                                {section.items.map((item) => (
                                    <Item key={item.title} href={item.href}>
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
