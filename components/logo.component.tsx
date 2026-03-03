import { cn } from "@/utils/utils";
import { ChartNoAxesGantt } from "lucide-react";
import React from "react";

interface WrapperProps {
    children: React.ReactNode;
    href?: string;
}

const Wrapper = ({ children, href }: WrapperProps) => {
    if (href) {
        return <a href={href}>{children}</a>;
    }

    return <React.Fragment>{children}</React.Fragment>;
};

type LogoVariant = "icon" | "icon-sm" | "full";

export interface LogoProps {
    variant: LogoVariant;
    href?: string;
}

export const Logo = ({ variant, href }: LogoProps) => {
    if (variant === "icon") {
        return (
            <Wrapper href={href}>
                <div className="flex h-8 w-8 cursor-default flex-col items-center justify-center rounded-lg bg-(--selection-border)">
                    <ChartNoAxesGantt
                        className={cn("text-primary size-4.5")}
                        strokeWidth={2}
                        color="white"
                        fill="var(--selection-bg)"
                    />
                </div>
            </Wrapper>
        );
    }

    if (variant === "icon-sm") {
        return (
            <Wrapper href={href}>
                <div className="flex h-6 w-6 cursor-default flex-col items-center justify-center rounded-md bg-(--selection-border)">
                    <ChartNoAxesGantt
                        className={cn("text-primary size-3.5")}
                        strokeWidth={2}
                        color="white"
                        fill="var(--selection-bg)"
                    />
                </div>
            </Wrapper>
        );
    }

    if (variant === "full") {
        return (
            <Wrapper href={href}>
                <div className="flex cursor-default flex-row items-center gap-2.5">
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
                </div>
            </Wrapper>
        );
    }
};
