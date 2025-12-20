"use client";

import { Hint } from "@/components/hint.component";
import { Button } from "@/components/ui/button";
import { useDialog } from "@/hooks/useDialog";
import { useRightSidebar } from "@/hooks/useRightSidebar";
import { useSelection } from "@/hooks/useSelection";
import { AtSign, ChartColumn, Plus, Sigma } from "lucide-react";

export const SpreadsheetOptions = () => {
    const dialog = useDialog();
    const rightSidebar = useRightSidebar();
    const selection = useSelection();

    const onFunctionsClick = () => {
        dialog.open("functions-dialog");
    };

    const onGraphClick = () => {
        rightSidebar.toggle("graph");
    };

    const onNewAliasClick = () => {
        dialog.open("aliases-dialog");
    };

    const onCreateGraphClick = () => {
        dialog.open("create-graph-dialog");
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

            <Hint label="Graph">
                <Button variant="ghost" size="icon-sm" onClick={onGraphClick}>
                    <ChartColumn />
                </Button>
            </Hint>

            <Hint label="Aliases">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={onNewAliasClick}
                >
                    <AtSign />
                </Button>
            </Hint>

            <Hint label="Create graph">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={onCreateGraphClick}
                    disabled={!!selection.selectedCell}
                >
                    <Plus />
                </Button>
            </Hint>
        </>
    );
};
