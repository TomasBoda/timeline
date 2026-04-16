"use client";

import { Model } from "@/api/model";
import { Hint } from "@/components/hint.component";
import { Logo } from "@/components/logo.component";
import { Button } from "@/components/ui/button";
import { Menubar } from "@/components/ui/menubar";
import { useTour } from "@/hooks/general/useTour";
import { DIALOGS, useDialog } from "@/hooks/general/useDialog";
import { CircleQuestionMark, LogOut, Settings, UserRound } from "lucide-react";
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
    datasets?: Model.Dataset[];
}

export const Menu = ({ user, project, datasets }: MenuProps) => {
    const dialog = useDialog();
    const tour = useTour();

    const onSignOutClick = async () => {
        dialog.open(DIALOGS.AUTH.SIGN_OUT);
    };

    const onSettingsClick = () => {
        if (!user) return;
        dialog.open(DIALOGS.SETTINGS, { user });
    };

    const onStartTourClick = () => {
        tour.start();
    };

    return (
        <div
            className="grid w-full grid-cols-[1fr_auto] items-center gap-2 border-b p-2"
            style={project ? { gridTemplateColumns: "1fr auto 1fr" } : {}}
        >
            <div className="flex flex-row items-center gap-2">
                <div className="ml-1">
                    <Logo variant="icon-sm" href="/" />
                </div>

                <Menubar className="h-auto border-none bg-transparent! p-0! shadow-none">
                    <FileMenu user={user} project={project} />
                    <EditMenu />
                    <ViewMenu
                        user={user}
                        project={project}
                        datasets={datasets}
                    />
                    <FormatMenu />

                    <ProjectsMenu />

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
                {user ? (
                    <>
                        <Button
                            id="tour-help"
                            size="icon-sm"
                            variant="ghost"
                            onClick={onStartTourClick}
                        >
                            <CircleQuestionMark />
                        </Button>

                        <Button
                            size="icon-sm"
                            variant="ghost"
                            onClick={onSettingsClick}
                        >
                            <Settings />
                        </Button>

                        <Hint label="Sign out">
                            <Button
                                size="icon-sm"
                                variant="ghost"
                                onClick={onSignOutClick}
                            >
                                <LogOut />
                            </Button>
                        </Hint>
                    </>
                ) : (
                    <Hint label="Sign in">
                        <a href="/auth/sign-in">
                            <Button size="icon-sm" variant="ghost">
                                <UserRound />
                            </Button>
                        </a>
                    </Hint>
                )}
            </div>
        </div>
    );
};
