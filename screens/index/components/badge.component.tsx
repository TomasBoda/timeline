import { Logo } from "@/components/logo.component";
import { cn } from "@/utils/utils";

type BadgeVariant = "light" | "dark";

interface BadgeProps {
    label: string;
    variant: BadgeVariant;
}

export const Badge = ({ label, variant }: BadgeProps) => {
    return (
        <div className="flex flex-row items-center gap-2">
            <Logo variant="icon" />

            <p
                className={cn(
                    "rounded-lg px-3.5 py-1.5 text-sm font-medium",
                    variant === "light"
                        ? "text-primary bg-primary/5"
                        : "text-primary-foreground bg-primary-foreground/10",
                )}
            >
                {label}
            </p>
        </div>
    );
};
