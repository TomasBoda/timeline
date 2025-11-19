"use client";

import { Model } from "@/api/model";
import { SettingsDialog } from "@/components/dialogs/settings.dialog";
import { Logo } from "@/components/logo.component";
import { Button } from "@/components/ui/button";
import { Menubar } from "@/components/ui/menubar";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useDialog } from "@/hooks/useDialog";
import { GithubIcon, LogOut, Settings, Trash2 } from "lucide-react";
import { EditMenu } from "./menus/edit.menu";
import { FileMenu } from "./menus/file.menu";
import { GraphMenu } from "./menus/graph.menu";
import { HelpMenu } from "./menus/help.menu";
import { ProjectsMenu } from "./menus/projects.menu";

interface MenuProps {
    user: Model.User;
    project?: Model.Project;
    projects: Model.Project[];
}

export const Menu = ({ user, project, projects }: MenuProps) => {
    const dialog = useDialog();

    const onSignOutClick = async () => {
        dialog.open("sign-out-dialog");
    };

    const onDeleteClick = () => {
        dialog.open("delete-dialog", { project });
    };

    return (
        <div className="flex w-full flex-row items-center gap-2 border-b p-2">
            <Logo className="ml-1" />

            <Menubar className="h-auto border-none p-0! shadow-none">
                <FileMenu user={user} project={project} />

                <EditMenu />

                <ProjectsMenu project={project} projects={projects} />

                <GraphMenu />

                <HelpMenu />
            </Menubar>

            <div className="flex-1" />

            <div className="flex flex-row items-center">
                {project && (
                    <Tooltip delayDuration={500}>
                        <TooltipTrigger asChild>
                            <Button
                                size="icon-sm"
                                variant="ghost"
                                onClick={onDeleteClick}
                            >
                                <Trash2 />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>Delete project</TooltipContent>
                    </Tooltip>
                )}

                <SettingsDialog
                    trigger={
                        <Button size="icon-sm" variant="ghost">
                            <Settings />
                        </Button>
                    }
                    user={user}
                />

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button
                            size="icon-sm"
                            variant="ghost"
                            onClick={onSignOutClick}
                        >
                            <LogOut />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Sign out</TooltipContent>
                </Tooltip>

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <a
                            href="https://github.com/TomasBoda/timesheets"
                            target="_blank"
                        >
                            <Button size="icon-sm" variant="ghost">
                                <GithubIcon />
                            </Button>
                        </a>
                    </TooltipTrigger>
                    <TooltipContent>GitHub</TooltipContent>
                </Tooltip>
            </div>
        </div>
    );
};
