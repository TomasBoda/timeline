import { Atom } from "lucide-react";

export const Logo = () => {
    return (
        <div className="flex flex-row items-center gap-2">
            <div className="bg-primary flex size-6 flex-row items-center justify-center rounded-sm">
                <Atom size={15} color="var(--primary-foreground)" />
            </div>
        </div>
    );
};
