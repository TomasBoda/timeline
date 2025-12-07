import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { useDialog } from "@/hooks/useDialog";
import { useRightSidebar } from "@/hooks/useRightSidebar";
import { AtSign, ChartColumn, Sigma } from "lucide-react";

export const ViewMenu = () => {
    const dialog = useDialog();
    const rightSidebar = useRightSidebar();

    const onGraphClick = () => {
        rightSidebar.toggle("graph");
    };

    const onAliasesClick = () => {
        dialog.open("aliases-dialog");
    };

    const onFunctionsClick = () => {
        dialog.open("functions-dialog");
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

                <MenubarItem onClick={onFunctionsClick}>
                    <Sigma />
                    Functions
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};
