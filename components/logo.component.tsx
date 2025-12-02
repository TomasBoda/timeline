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
};
