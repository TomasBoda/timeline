"use client";

import { Hint } from "@/components/hint.component";
import { Button } from "@/components/ui/button";
import { useDialog } from "@/hooks/useDialog";
import { Sigma } from "lucide-react";

export const FunctionsOptions = () => {
    const dialog = useDialog();

    const onFunctionsClick = () => {
        dialog.open("functions-dialog");
    };

    return (
        <>
            <Hint label="Functions">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={onFunctionsClick}
                >
                    <Sigma />
                </Button>
            </Hint>
        </>
    );
};
