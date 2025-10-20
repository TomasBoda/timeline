import { Atom } from "lucide-react";

export const Logo = () => {
    return (
        <div className="flex flex-row items-center gap-2">
            <div className="flex flex-row items-center justify-center bg-primary size-6 rounded-sm">
                <Atom size={15} color="var(--primary-foreground)" />
            </div>
        </div>
    );
};
