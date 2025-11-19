import { cn } from "@/lib/utils";
import { Box } from "lucide-react";

interface LogoProps {
    className?: string;
}

export const Logo = ({ className }: LogoProps) => {
    return (
        /* eslint-disable-next-line @next/next/no-html-link-for-pages */
        <a href="/" className="cursor-default">
            <Box
                className={cn("text-primary size-6", className)}
                strokeWidth={1.5}
                color="var(--selection-border)"
                fill="var(--selection-bg)"
            />
        </a>
    );
};
