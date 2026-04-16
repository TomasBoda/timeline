import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { useAlignment } from "@/hooks/spreadsheet/useAlignment";
import { useFont } from "@/hooks/spreadsheet/useFont";
import { useRightSidebar } from "@/hooks/ui/useRightSidebar";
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
    const font = useFont();
    const alignment = useAlignment();

    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted font-normal transition-all">
                Format
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem onClick={font.onBoldClick}>
                    <Bold />
                    Bold
                    <MenubarShortcut>⌘B</MenubarShortcut>
                </MenubarItem>

                <MenubarItem onClick={font.onItalicClick}>
                    <Italic />
                    Italic
                    <MenubarShortcut>⌘I</MenubarShortcut>
                </MenubarItem>

                <MenubarItem onClick={font.onUnderlineClick}>
                    <Underline />
                    Underline
                    <MenubarShortcut>⌘U</MenubarShortcut>
                </MenubarItem>

                <MenubarSeparator />

                <MenubarItem
                    onClick={() => alignment.onAlignmentChange("left")}
                >
                    <TextAlignStart />
                    Align left
                </MenubarItem>

                <MenubarItem
                    onClick={() => alignment.onAlignmentChange("center")}
                >
                    <TextAlignCenter />
                    Align center
                </MenubarItem>

                <MenubarItem
                    onClick={() => alignment.onAlignmentChange("right")}
                >
                    <TextAlignEnd />
                    Align right
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};
