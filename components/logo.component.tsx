import { Atom } from "lucide-react";

export const Logo = () => {
    return (
        <div className="bg-secondary rounded-md p-1.5">
            <Atom className="text-primary size-4" />
        </div>
    );

    return (
        <div className="rounded-md border-[1.5px] border-(--selection-border)/50 bg-(--selection-bg) p-1">
            <Atom className="size-4 text-(--selection-border)" />
        </div>
    );
};
