"use client";

import { Model } from "@/api/model";
import { Button } from "@/components/ui/button";
import { Menubar } from "@/components/ui/menubar";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useDialog } from "@/hooks/useDialog";
import {
    ChartNoAxesGantt,
    LogOut,
    Settings,
    Trash2,
    UserRound,
} from "lucide-react";
import { ChatMenu } from "./menus/chat.menu";
import { EditMenu } from "./menus/edit.menu";
import { FileMenu } from "./menus/file.menu";
import { GraphMenu } from "./menus/graph.menu";
import { HelpMenu } from "./menus/help.menu";
import { ProjectsMenu } from "./menus/projects.menu";

interface MenuProps {
    user?: Model.User;
    project?: Model.Project;
    projects?: Model.Project[];
}

export const Menu = ({ user, project, projects }: MenuProps) => {
    const dialog = useDialog();

    const onSignOutClick = async () => {
        dialog.open("sign-out-dialog");
    };

    const onDeleteClick = () => {
        dialog.open("delete-dialog", { project });
    };

    const onSettingsClick = () => {
        dialog.open("settings-dialog", { user });
    };

    return (
        <div className="flex w-full flex-row items-center gap-2 border-b p-2">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="cursor-default">
                <ChartNoAxesGantt
                    className="text-primary mr-1 ml-1 size-5"
                    strokeWidth={2}
                    color="var(--selection-border)"
                    fill="var(--selection-bg)"
                />
            </a>

            <Menubar className="h-auto border-none p-0! shadow-none">
                <FileMenu user={user} project={project} />

                <EditMenu />

                {projects && (
                    <ProjectsMenu project={project} projects={projects} />
                )}

                <GraphMenu />

                {user?.role === "admin" && <ChatMenu />}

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

                {user ? (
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
                ) : (
                    <Tooltip delayDuration={500}>
                        <a href="/auth/sign-in">
                            <TooltipTrigger asChild>
                                <Button size="icon-sm" variant="ghost">
                                    <UserRound />
                                </Button>
                            </TooltipTrigger>
                        </a>
                        <TooltipContent>Sign in</TooltipContent>
                    </Tooltip>
                )}

                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button
                            size="icon-sm"
                            variant="ghost"
                            onClick={onSettingsClick}
                        >
                            <Settings />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Settings</TooltipContent>
                </Tooltip>
            </div>
        </div>
    );
};
