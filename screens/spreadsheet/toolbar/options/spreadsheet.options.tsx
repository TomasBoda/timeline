"use client";

import { Model } from "@/api/model";
import { Hint } from "@/components/hint.component";
import { Button } from "@/components/ui/button";
import { useDialog } from "@/hooks/useDialog";
import { useSelection } from "@/hooks/useSelection";
import { AtSign, ChartColumn, Database, Parentheses } from "lucide-react";

interface SpreadsheetOptionsProps {
    user?: Model.User;
    project?: Model.Project;
    datasets?: Model.Dataset[];
}

export const SpreadsheetOptions = ({
    user,
    project,
    datasets,
}: SpreadsheetOptionsProps) => {
    const dialog = useDialog();
    const selection = useSelection();

    const onCreateGraphClick = () => {
        dialog.open("create-graph-dialog");
    };

    const onDatasetsClick = () => {
        if (!project || !datasets) return;
        dialog.open("datasets-dialog", { user, project, datasets });
    };

    const onNewAliasClick = () => {
        dialog.open("aliases-dialog");
    };

    const onNewLambdaClick = () => {
        dialog.open("lambdas-dialog");
    };

    const isCreateGraphDisabled =
        !!selection.selectedCell ||
        !selection.selection?.start ||
        !selection.selection?.end;

    return (
        <>
            <Hint label="Create graph">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={onCreateGraphClick}
                    disabled={isCreateGraphDisabled}
                >
                    <ChartColumn />
                </Button>
            </Hint>

            <Hint label="Datasets">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={onDatasetsClick}
                    disabled={!project || !datasets}
                >
                    <Database />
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

            <Hint label="Lambdas">
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={onNewLambdaClick}
                >
                    <Parentheses />
                </Button>
            </Hint>
        </>
    );
};
