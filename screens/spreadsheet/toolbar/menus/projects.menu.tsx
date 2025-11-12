import { Model } from "@/api/model";
import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { Check, FolderClosed } from "lucide-react";

interface ProjectsMenuProps {
    project?: Model.Project;
    projects: Model.Project[];
}

export const ProjectsMenu = ({ project, projects }: ProjectsMenuProps) => {
    if (projects.length === 0) return null;

    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                Projects
            </MenubarTrigger>

            <MenubarContent>
                {projects.map((item) => (
                    <a href={`/spreadsheet/${item.id}`} key={item.id}>
                        <MenubarItem>
                            <FolderClosed />
                            {item.title}

                            {item.id === project?.id && (
                                <MenubarShortcut>
                                    <Check />
                                </MenubarShortcut>
                            )}
                        </MenubarItem>
                    </a>
                ))}
            </MenubarContent>
        </MenubarMenu>
    );
};
