import { Model } from "@/api/model";
import { List } from "@/components/list.component";
import {
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarTrigger,
} from "@/components/ui/menubar";
import { cn } from "@/lib/utils";
import { FolderClosed } from "lucide-react";

interface ProjectsMenuProps {
    project?: Model.Project;
    projects: Model.ProjectPartial[];
}

export const ProjectsMenu = ({ project, projects }: ProjectsMenuProps) => {
    if (projects.length === 0) return null;

    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                Projects
            </MenubarTrigger>

            <MenubarContent>
                <List
                    items={projects}
                    render={(item) => (
                        <a href={`/spreadsheet/${item.id}`} key={item.id}>
                            <MenubarItem
                                className={cn(
                                    item.id === project?.id
                                        ? "bg-(--selection-bg)! font-medium text-(--selection-border)!"
                                        : "",
                                )}
                            >
                                <FolderClosed
                                    color={
                                        item.id === project?.id
                                            ? "var(--selection-border)"
                                            : undefined
                                    }
                                />

                                {item.title}
                            </MenubarItem>
                        </a>
                    )}
                />
            </MenubarContent>
        </MenubarMenu>
    );
};
