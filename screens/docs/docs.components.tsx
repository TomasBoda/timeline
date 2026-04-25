import { cn, Utils } from "@/utils/utils";

interface TypographyProps {
    className?: string;
    children?: React.ReactNode;
}

export const Heading1 = ({ className, children }: TypographyProps) => (
    <h2 className={cn("text-3xl font-semibold", className)}>{children}</h2>
);

export const Heading2 = ({ className, children }: TypographyProps) => (
    <h3 className={cn("text-xl font-semibold", className)}>{children}</h3>
);

export const Heading3 = ({ className, children }: TypographyProps) => (
    <h4 className={cn("text-lg font-semibold", className)}>{children}</h4>
);

export const Heading4 = ({ className, children }: TypographyProps) => (
    <h4 className={cn("text-sm font-semibold", className)}>{children}</h4>
);

export const Paragraph = ({ className, children }: TypographyProps) => (
    <p className={cn("text-md leading-[160%] font-normal", className)}>
        {children}
    </p>
);

export const CodeBlock = ({
    className,
    code,
}: TypographyProps & { code: string }) => (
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

export const Highlighted = ({
    className,
    code,
}: TypographyProps & { code: string }) => (
    <span
        className={cn("font-mono font-medium", className)}
        dangerouslySetInnerHTML={{ __html: Utils.highlight(code) }}
    />
);

export const Video = ({ src }: { src: string }) => (
    <video
        src={src}
        autoPlay={true}
        muted
        loop
        controls={true}
        className="w-full rounded-lg border"
    />
);

export const Spacing = ({ className, children }: TypographyProps) => (
    <div className={cn("h-3", className)}>{children}</div>
);
