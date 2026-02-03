import { cn } from "@/lib/utils";
import { ChartNoAxesGantt } from "lucide-react";

type LogoVariant = "icon" | "icon-sm" | "full";

export interface LogoProps {
    variant: LogoVariant;
    href?: string;
}

export const Logo = ({ variant, href }: LogoProps) => {
    if (variant === "icon") {
        return (
            <a
                href={href}
                className="flex h-8 w-8 cursor-default flex-col items-center justify-center rounded-lg bg-(--selection-border)"
            >
                <ChartNoAxesGantt
                    className={cn("text-primary size-4.5")}
                    strokeWidth={2}
                    color="white"
                    fill="var(--selection-bg)"
                />
            </a>
        );
    }

    if (variant === "icon-sm") {
        return (
            <a
                href={href}
                className="flex h-6 w-6 cursor-default flex-col items-center justify-center rounded-md bg-(--selection-border)"
            >
                <ChartNoAxesGantt
                    className={cn("text-primary size-3.5")}
                    strokeWidth={2}
                    color="white"
                    fill="var(--selection-bg)"
                />
            </a>
        );
    }

    if (variant === "full") {
        return (
            <a
                href={href}
                className="flex cursor-default flex-row items-center gap-2.5"
            >
                <div className="flex h-6 w-6 flex-col items-center justify-center rounded-md bg-(--selection-border)">
                    <ChartNoAxesGantt
                        className={cn("text-primary size-3.5")}
                        strokeWidth={2}
                        color="white"
                        fill="var(--selection-bg)"
                    />
                </div>

                <div className="text-md font-semibold tracking-tight">
                    TIMELINE
                </div>
            </a>
        );
    }
};
