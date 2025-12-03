import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { useRightSidebar } from "@/hooks/useRightSidebar";
import {
    Bold,
    ChartColumn,
    Italic,
    TextAlignCenter,
    TextAlignEnd,
    TextAlignStart,
    Underline,
} from "lucide-react";

export const FormatMenu = () => {
    const rightSidebar = useRightSidebar();

    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted font-normal transition-all">
                Format
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem>
                    <Bold />
                    Bold
                </MenubarItem>

                <MenubarItem>
                    <Italic />
                    Italic
                </MenubarItem>

                <MenubarItem>
                    <Underline />
                    Underline
                </MenubarItem>

                <MenubarSeparator />

                <MenubarItem>
                    <TextAlignStart />
                    Align left
                </MenubarItem>

                <MenubarItem>
                    <TextAlignCenter />
                    Align center
                </MenubarItem>

                <MenubarItem>
                    <TextAlignEnd />
                    Align right
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};
