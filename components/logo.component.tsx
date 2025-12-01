import { cn } from "@/lib/utils";
import { ChartNoAxesGantt } from "lucide-react";

interface LogoProps {
    className?: string;
}

export const Logo = ({ className }: LogoProps) => {
    return (
        <>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
                className={cn(
                    "flex cursor-default flex-row items-center font-semibold tracking-wider",
                    className,
                )}
                href="/"
            >
                TIM
                <ChartNoAxesGantt
                    className={cn("text-primary size-4.5")}
                    strokeWidth={2}
                    color="var(--selection-border)"
                    fill="var(--selection-bg)"
                />
                LIN
                <ChartNoAxesGantt
                    className={cn("text-primary size-4.5")}
                    strokeWidth={2}
                    color="var(--selection-border)"
                    fill="var(--selection-bg)"
                />
            </a>
        </>
    );

    return (
        /* eslint-disable-next-line @next/next/no-html-link-for-pages */
        <a href="/" className="cursor-default">
            <div className="flex flex-row items-center gap-2">
                <ChartNoAxesGantt
                    className={cn("text-primary size-5", className)}
                    strokeWidth={2}
                    color="var(--selection-border)"
                    fill="var(--selection-bg)"
                />

                <span className="font-normal tracking-wider">
                    <span className="font-semibold">TIMELINE</span>
                </span>
            </div>
        </a>
    );
};
