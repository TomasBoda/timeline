"use client";

import { Input } from "@/components/ui/input";
import { useState } from "react";

export const Formula = () => {
    const [formula, setFormula] = useState("");

    return (
        <div className="w-full grid grid-cols-[150px_1fr]">
            <Input
                type="text"
                value="A1"
                className="w-full bg-background rounded-none shadow-none border-0 border-b border-r"
                disabled
            />

            <Input
                type="text"
                value={formula}
                onChange={(e) => setFormula(e.target.value)}
                placeholder="fx"
                className="w-full bg-background rounded-none shadow-none border-0 border-b"
            />
        </div>
    );
};
