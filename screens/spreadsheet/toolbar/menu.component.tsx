"use client";

import { Model } from "@/api/model";
import { Debug } from "@/components/debug.component";
import { Hint } from "@/components/hint.component";
import { Button } from "@/components/ui/button";
import { Menubar } from "@/components/ui/menubar";
import { useDialog } from "@/hooks/useDialog";
import { ChartNoAxesGantt, LogOut, Settings, UserRound } from "lucide-react";
import { DataMenu } from "./menus/data.menu";
import { EditMenu } from "./menus/edit.menu";
import { FileMenu } from "./menus/file.menu";
import { FormatMenu } from "./menus/format.menu";
import { HelpMenu } from "./menus/help.menu";
import { ProjectMenu } from "./menus/project.menu";
import { ProjectsMenu } from "./menus/projects.menu";
import { ViewMenu } from "./menus/view.menu";

interface MenuProps {
    user?: Model.User;
    project?: Model.Project;
    projects?: Model.ProjectPartial[];
    datasets?: Model.Dataset[];
}

export const Menu = ({ user, project, projects, datasets }: MenuProps) => {
    const dialog = useDialog();

    const onSignOutClick = async () => {
        dialog.open("sign-out-dialog");
    };

    const onSettingsClick = () => {
        dialog.open("settings-dialog", { user });
    };

    return (
        <div
            className="grid w-full grid-cols-[1fr_auto] items-center gap-2 border-b p-2"
            style={project ? { gridTemplateColumns: "1fr auto 1fr" } : {}}
        >
            <div className="flex flex-row items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/" className="cursor-default">
                    <ChartNoAxesGantt
                        className="text-primary mr-1 ml-1 size-5"
                        strokeWidth={2}
                        color="var(--selection-border)"
                        fill="var(--selection-bg)"
                    />
                </a>

                <Menubar className="h-auto border-none bg-transparent! p-0! shadow-none">
                    <FileMenu user={user} project={project} />
                    <EditMenu />
                    <ViewMenu />
                    <FormatMenu />

                    {project && datasets && (
                        <DataMenu
                            user={user}
                            project={project}
                            datasets={datasets}
                        />
                    )}

                    {projects && (
                        <ProjectsMenu project={project} projects={projects} />
                    )}

                    <HelpMenu />
                </Menubar>
            </div>

            {project && (
                <ProjectMenu
                    user={user}
                    project={project}
                    datasets={datasets ?? []}
                />
            )}

            <div className="flex flex-row items-center justify-end">
                <Debug />

                {user ? (
                    <Hint label="Sign out">
                        <Button
                            size="icon-sm"
                            variant="ghost"
                            onClick={onSignOutClick}
                        >
                            <LogOut />
                        </Button>
                    </Hint>
                ) : (
                    <Hint label="Sign in">
                        <a href="/auth/sign-in">
                            <Button size="icon-sm" variant="ghost">
                                <UserRound />
                            </Button>
                        </a>
                    </Hint>
                )}

                <Hint label="Settings">
                    <Button
                        size="icon-sm"
                        variant="ghost"
                        onClick={onSettingsClick}
                    >
                        <Settings />
                    </Button>
                </Hint>
            </div>
        </div>
    );
};
