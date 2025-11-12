import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { Clipboard, Copy, RotateCcw, Scissors } from "lucide-react";

export const EditMenu = () => {
    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                Edit
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem>
                    <Scissors />
                    Cut
                </MenubarItem>

                <MenubarItem>
                    <Copy />
                    Copy
                </MenubarItem>

                <MenubarItem>
                    <Clipboard />
                    Paste
                </MenubarItem>

                <MenubarSeparator />

                <MenubarItem>
                    <RotateCcw />
                    Clear
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};
