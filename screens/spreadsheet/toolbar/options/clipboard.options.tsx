"use client";

import { Hint } from "@/components/hint.component";
import { Button } from "@/components/ui/button";
import { Clipboard, Copy, Scissors } from "lucide-react";

export const ClipboardOptions = () => {
    return (
        <>
            <Hint label="Paste">
                <Button variant="ghost" size="icon-sm">
                    <Clipboard />
                </Button>
            </Hint>

            <Hint label="Copy">
                <Button variant="ghost" size="icon-sm">
                    <Copy />
                </Button>
            </Hint>

            <Hint label="Cut">
                <Button variant="ghost" size="icon-sm">
                    <Scissors className="rotate-270" />
                </Button>
            </Hint>
        </>
    );
};
