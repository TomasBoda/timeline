import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { DIALOGS, useDialog } from "@/hooks/useDialog";
import { useRightSidebar } from "@/hooks/useRightSidebar";
import { AtSign, ChartColumn, Parentheses, Sigma } from "lucide-react";

export const ViewMenu = () => {
    const dialog = useDialog();
    const rightSidebar = useRightSidebar();

    const onGraphClick = () => {
        rightSidebar.toggle("graph");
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
