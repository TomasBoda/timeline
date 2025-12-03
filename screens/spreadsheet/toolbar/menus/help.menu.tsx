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
                <a href="/docs" target="_blank">
                    <MenubarItem>
                        <GraduationCap />
                        Docs
                    </MenubarItem>
                </a>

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
