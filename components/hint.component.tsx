import { ReactNode } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

interface HintProps {
    label: string;
    children?: ReactNode;
}

export const Hint = ({ label, children }: HintProps) => (
    <Tooltip delayDuration={500}>
        <TooltipTrigger asChild>
            <span>{children}</span>
        </TooltipTrigger>
        <TooltipContent>{label}</TooltipContent>
    </Tooltip>
);
