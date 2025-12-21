import { Model } from "@/api/model";
import { Menu } from "./menu.component";
import { Options } from "./options.component";

interface ToolbarProps {
    user?: Model.User;
    project?: Model.Project;
    projects?: Model.ProjectPartial[];
    datasets?: Model.Dataset[];
}

export const Toolbar = ({
    user,
    project,
    projects,
    datasets,
}: ToolbarProps) => {
    return (
        <div className="flex w-full flex-col items-start border-b">
            <Menu
                user={user}
                project={project}
                projects={projects}
                datasets={datasets}
            />
            <Options user={user} project={project} datasets={datasets} />
        </div>
    );
};
