import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { useRightSidebar } from "@/hooks/useRightSidebar";
import { ChartColumn } from "lucide-react";

export const ViewMenu = () => {
    const rightSidebar = useRightSidebar();

    const onGraphClick = () => {
        rightSidebar.toggle("graph");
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
            </MenubarContent>
        </MenubarMenu>
    );
};
