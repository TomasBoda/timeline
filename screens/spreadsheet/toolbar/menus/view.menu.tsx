import { Model } from "@/api/model";
import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { DIALOGS, useDialog } from "@/hooks/general/useDialog";
import { useRightSidebar } from "@/hooks/general/useRightSidebar";
import {
    AtSign,
    ChartColumn,
    Database,
    Parentheses,
    Sigma,
} from "lucide-react";

interface ViewMenuProps {
    user?: Model.User;
    project?: Model.Project;
    datasets?: Model.Dataset[];
}

export const ViewMenu = ({ user, project, datasets }: ViewMenuProps) => {
    const dialog = useDialog();
    const rightSidebar = useRightSidebar();

    const onGraphClick = () => {
        rightSidebar.toggle("graph");
    };

    const onDatasetsClick = () => {
        if (!project || !datasets) return;
        dialog.open(DIALOGS.DATASETS.LIST, { user, project, datasets });
    };

    const onAliasesClick = () => {
        dialog.open(DIALOGS.ALIASES.LIST);
    };

    const onLambdasClick = () => {
        dialog.open(DIALOGS.LAMBDAS.LIST);
    };

    const onFunctionsClick = () => {
        dialog.open(DIALOGS.FUNCTIONS);
    };

    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted font-normal transition-all">
                View
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem onClick={onGraphClick}>
                    <ChartColumn />
                    Graph
                    <MenubarShortcut>⌘G</MenubarShortcut>
                </MenubarItem>

                <MenubarItem
                    onClick={onDatasetsClick}
                    disabled={!project || !datasets}
                >
                    <Database />
                    Datasets
                </MenubarItem>

                <MenubarItem onClick={onAliasesClick}>
                    <AtSign />
                    Aliases
                </MenubarItem>

                <MenubarItem onClick={onLambdasClick}>
                    <Parentheses />
                    Lambdas
                </MenubarItem>

                <MenubarItem onClick={onFunctionsClick}>
                    <Sigma />
                    Functions
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};
