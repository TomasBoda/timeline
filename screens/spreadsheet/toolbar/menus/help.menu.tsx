import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { Github, GraduationCap, Sigma } from "lucide-react";

export const HelpMenu = () => {
    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                Help
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem>
                    <GraduationCap />
                    Docs
                </MenubarItem>

                <MenubarItem>
                    <Sigma />
                    Functions
                </MenubarItem>

                <a
                    href="https://github.com/TomasBoda/timesheets"
                    target="_blank"
                >
                    <MenubarItem>
                        <Github />
                        GitHub
                    </MenubarItem>
                </a>
            </MenubarContent>
        </MenubarMenu>
    );
};
