"use client";

import { Model } from "@/api/model";
import { SettingsDialog } from "@/components/dialogs/settings.dialog";
import { Button } from "@/components/ui/button";
import {
    Menubar,
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarShortcut,
    MenubarTrigger,
} from "@/components/ui/menubar";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { useDialog } from "@/hooks/useDialog";
import { useRightSidebar } from "@/hooks/useRightSidebar";
import {
    Atom,
    Check,
    Clipboard,
    Copy,
    Download,
    Ellipsis,
    FolderClosed,
    Github,
    GithubIcon,
    GraduationCap,
    LogOut,
    Plus,
    RotateCcw,
    Save,
    Scissors,
    Settings,
    Sigma,
    Trash2,
    Upload,
} from "lucide-react";

interface FileMenuProps {
    user: Model.User;
    project?: Model.Project;
}

const FileMenu = ({ user, project }: FileMenuProps) => {
    const dialog = useDialog();

    const onSaveClick = () => {
        dialog.open("save-dialog", { user, project });
    };

    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-3 font-normal transition-all">
                File
            </MenubarTrigger>

            <MenubarContent>
                <a href="/spreadsheet">
                    <MenubarItem>
                        <Plus />
                        New
                        <MenubarShortcut>⌘B</MenubarShortcut>
                    </MenubarItem>
                </a>

                <MenubarItem onClick={onSaveClick}>
                    <Save />
                    Save
                    <MenubarShortcut>⌘S</MenubarShortcut>
                </MenubarItem>

                <MenubarSeparator />

                <MenubarItem>
                    <Download />
                    Import
                    <MenubarShortcut>⌘I</MenubarShortcut>
                </MenubarItem>

                <MenubarItem>
                    <Upload />
                    Export
                    <MenubarShortcut>⌘E</MenubarShortcut>
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};

const EditMenu = () => {
    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                Edit
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem>
                    <Scissors />
                    Cut
                </MenubarItem>

                <MenubarItem>
                    <Copy />
                    Copy
                </MenubarItem>

                <MenubarItem>
                    <Clipboard />
                    Paste
                </MenubarItem>

                <MenubarSeparator />

                <MenubarItem>
                    <RotateCcw />
                    Clear
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};

interface ProjectsMenuProps {
    project?: Model.Project;
    projects: Model.Project[];
}

const ProjectsMenu = ({ project, projects }: ProjectsMenuProps) => {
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

const GraphMenu = () => {
    const rightSidebar = useRightSidebar();

    return (
        <MenubarMenu>
            <MenubarTrigger
                className="hover:bg-muted px-2 font-normal transition-all"
                onClick={rightSidebar.toggle}
            >
                Graph
            </MenubarTrigger>
        </MenubarMenu>
    );
};

const HelpMenu = () => {
    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                Help
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem>
                    <GraduationCap />
                    Docs
                </MenubarItem>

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

    const onSimulationClick = () => {
        dialog.open("simulation-dialog");
    };

    return (
        <div className="flex w-full flex-row items-center gap-2 border-b p-2">
            <div className="rounded-md border-[1.5px] border-(--selection-border)/50 bg-(--selection-bg) p-1">
                <Atom className="size-4 text-(--selection-border)" />
            </div>

            <Menubar className="h-auto border-none p-0! shadow-none">
                <FileMenu user={user} project={project} />
                <EditMenu />
                {projects.length > 0 && (
                    <ProjectsMenu project={project} projects={projects} />
                )}
                <GraphMenu />
                <HelpMenu />
            </Menubar>

            <div className="flex-1" />

            <div className="flex flex-row items-center">
                <Tooltip delayDuration={500}>
                    <TooltipTrigger asChild>
                        <Button
                            size="icon-sm"
                            variant="ghost"
                            onClick={onSimulationClick}
                        >
                            <Ellipsis />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent>Simulation options</TooltipContent>
                </Tooltip>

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
