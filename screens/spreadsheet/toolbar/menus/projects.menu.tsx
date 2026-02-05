import { MenubarMenu, MenubarTrigger } from "@/components/ui/menubar";

export const ProjectsMenu = () => {
    return (
        <MenubarMenu>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/spreadsheet/projects">
                <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                    Projects
                </MenubarTrigger>
            </a>
        </MenubarMenu>
    );
};
