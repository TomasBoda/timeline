"use client";

import { Hint } from "@/components/hint.component";
import { Button } from "@/components/ui/button";
import { useAlignment } from "@/hooks/spreadsheet/useAlignment";
import { TextAlignCenter, TextAlignEnd, TextAlignStart } from "lucide-react";

export const AlignmentOptions = () => {
    const alignment = useAlignment();

    return (
        <>
            <Hint label="Align left">
                <Button
                    variant={
                        alignment.alignment === "left" ? "secondary" : "ghost"
                    }
                    size="icon-sm"
                    onClick={() => alignment.onAlignmentChange("left")}
                >
                    <TextAlignStart />
                </Button>
            </Hint>

            <Hint label="Align center">
                <Button
                    variant={
                        alignment.alignment === "center" ? "secondary" : "ghost"
                    }
                    size="icon-sm"
                    onClick={() => alignment.onAlignmentChange("center")}
                >
                    <TextAlignCenter />
                </Button>
            </Hint>

            <Hint label="Align right">
                <Button
                    variant={
                        alignment.alignment === "right" ? "secondary" : "ghost"
                    }
                    size="icon-sm"
                    onClick={() => alignment.onAlignmentChange("right")}
                >
                    <TextAlignEnd />
                </Button>
            </Hint>
        </>
    );
};
