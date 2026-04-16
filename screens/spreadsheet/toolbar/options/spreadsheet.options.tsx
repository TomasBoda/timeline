"use client";

import { Model } from "@/api/model";
import { Hint } from "@/components/hint.component";
import { Button } from "@/components/ui/button";
import { DIALOGS, useDialog } from "@/hooks/general/useDialog";
import { useSelection } from "@/hooks/spreadsheet/useSelection";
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
        dialog.open(DIALOGS.GRAPH);
    };

    const onDatasetsClick = () => {
        if (!project || !datasets) return;
        dialog.open(DIALOGS.DATASETS.LIST, { user, project, datasets });
    };

    const onNewAliasClick = () => {
        dialog.open(DIALOGS.ALIASES.LIST);
    };

    const onNewLambdaClick = () => {
        dialog.open(DIALOGS.LAMBDAS.LIST);
    };

    const isCreateGraphDisabled =
        !!selection.selectedCell ||
        !selection.selection?.start ||
        !selection.selection?.end;

    return (
        <>
            <Hint
                label={
                    isCreateGraphDisabled
                        ? "Select a range of cells to create a graph"
                        : "Create graph"
                }
            >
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
                    id="tour-datasets"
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
                    id="tour-aliases"
                    variant="ghost"
                    size="icon-sm"
                    onClick={onNewAliasClick}
                >
                    <AtSign />
                </Button>
            </Hint>

            <Hint label="Lambdas">
                <Button
                    id="tour-lambdas"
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
