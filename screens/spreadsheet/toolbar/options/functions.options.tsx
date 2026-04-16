"use client";

import { Hint } from "@/components/hint.component";
import { Button } from "@/components/ui/button";
import { DIALOGS, useDialog } from "@/hooks/general/useDialog";
import { Sigma } from "lucide-react";

export const FunctionsOptions = () => {
    const dialog = useDialog();

    const onFunctionsClick = () => {
        dialog.open(DIALOGS.FUNCTIONS);
    };

    return (
        <>
            <Hint label="Functions">
                <Button
                    id="tour-functions"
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
