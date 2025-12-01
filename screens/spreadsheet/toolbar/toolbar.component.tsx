import { Model } from "@/api/model";
import { Menu } from "./menu.component";
import { Options } from "./options.component";

interface ToolbarProps {
    user?: Model.User;
    project?: Model.Project;
    projects?: Model.Project[];
}

export const Toolbar = ({ user, project, projects }: ToolbarProps) => {
    return (
        <div className="flex w-full flex-col items-start border-b">
            <Menu user={user} project={project} projects={projects} />
            <Options />
        </div>
    );
};
