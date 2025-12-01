"use client";

import { Button } from "@/components/ui/button";
import { useDialog } from "@/hooks/useDialog";
import { Sigma } from "lucide-react";

export const FormulaOptions = () => {
    const dialog = useDialog();

    const onFunctionsClick = () => {
        //dialog.open("functions-dialog");
    };

    return (
        <>
            <Button variant="ghost" size="icon-sm" onClick={onFunctionsClick}>
                <Sigma />
            </Button>
        </>
    );
};
