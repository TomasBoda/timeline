import { Logo } from "@/components/logo.component";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Utils } from "@/utils/utils";
import { Metadata } from "next";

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
    href,
}: TypographyProps & { href?: string }) => {
    return (
        <a
            className={cn(
                "hover:text-primary text-primary/65 w-full cursor-default rounded-md px-2 py-1.5 text-sm font-normal transition-colors",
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
            autoPlay
            muted
            loop
            className="w-full rounded-lg border"
        />
    );
};

interface DocsLayoutProps {
    children: React.ReactNode;
}

/*
    - built-in time

*/

export default function DocsLayout({ children }: DocsLayoutProps) {
    return (
        <div className="grid w-full grid-cols-[300px_1fr]">
            <div className="bg-sidebar sticky top-0 flex h-screen w-full flex-col items-start overflow-y-auto border-r p-10">
                <div className="flex h-auto w-full flex-col items-start">
                    <Logo className="mb-8 ml-2" />

                    <Heading4 className="p-2">Getting started</Heading4>
                    <Separator className="mx-2 my-1" />
                    <Item href="/docs">Introduction</Item>
                    <Item>Getting started</Item>
                    <Item>Fundamentals</Item>

                    <Spacing />

                    <Heading4 className="p-2">Fundamentals</Heading4>
                    <Separator className="mx-2 my-1" />
                    <Item href="/docs/fundamentals/built-in-time">
                        Built-in time
                    </Item>
                    <Item href="/docs/fundamentals/time-aware-cells">
                        Time-aware cells
                    </Item>
                    <Item href="/docs/fundamentals/time-aware-ranges">
                        Time-aware ranges
                    </Item>
                    <Item href="/docs/fundamentals/three-dimensional-ranges">
                        Three-dimensional ranges
                    </Item>

                    <Spacing />

                    <Heading4 className="p-2">Features</Heading4>
                    <Separator className="mx-2 my-1" />
                    <Item href="/docs/features/aliases">Aliases</Item>
                    <Item href="/docs/features/datasets">Datasets</Item>
                    <Item href="/docs/fundamentals/time-aware-ranges">
                        Graphs
                    </Item>

                    <Spacing />

                    <Heading4 className="p-2">Language</Heading4>
                    <Separator className="mx-2 my-1" />
                    <Item>Language syntax</Item>
                    <Item>Basic constructs</Item>
                    <Item>Supported functions</Item>

                    <Spacing />

                    <Heading4 className="p-2">Visualisation</Heading4>
                    <Separator className="mx-2 my-1" />
                    <Item>Fundamentals</Item>
                    <Item>Basic shapes</Item>
                    <Item>Visual properties</Item>
                    <Item>Transformations</Item>
                    <Item>Composition</Item>
                    <Item>Rendering</Item>
                </div>
            </div>

            <div className="flex w-full flex-col items-start p-20">
                {children}
            </div>
        </div>
    );
}
