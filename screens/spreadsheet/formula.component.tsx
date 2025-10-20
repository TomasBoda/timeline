"use client";

import { Input } from "@/components/ui/input";
import { useFormula } from "@/hooks/useFormula";

export const Formula = () => {
    const formula = useFormula();

    return (
        <div className="w-full grid grid-cols-[150px_1fr]">
            <Input
                type="text"
                value="A1"
                className="w-full bg-background rounded-none shadow-none border-0 border-b border-r"
                disabled
            />

            <Input
                ref={formula.ref}
                type="text"
                value={formula.value}
                onChange={(e) => formula.setValue(e.target.value)}
                placeholder="fx"
                className="w-full bg-background rounded-none shadow-none border-0 border-b"
            />
        </div>
    );
};
