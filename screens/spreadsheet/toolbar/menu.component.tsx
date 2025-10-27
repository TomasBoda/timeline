"use client";

import { Model } from "@/api/model";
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
import { useDialog } from "@/hooks/useDialog";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useSpreadsheet } from "@/hooks/useSpreadsheet";
import { getClientSupabase } from "@/utils/supabase/client";
import {
    Clipboard,
    Copy,
    Download,
    FolderClosed,
    Github,
    GraduationCap,
    LogOut,
    Menu as MenuIcon,
    Plus,
    Redo2,
    RotateCcw,
    Save,
    Scissors,
    Settings,
    Sigma,
    Undo2,
    Upload,
} from "lucide-react";
import { useState } from "react";
import { SpreadsheetData } from "../spreadsheet.data";
import { CellId } from "../spreadsheet.model";

interface FileMenuProps {
    user: Model.User;
    project?: Model.Project;
    projects: Model.Project[];
}

const FileMenu = ({ user, project, projects }: FileMenuProps) => {
    const dialog = useDialog();

    const onSaveClick = () => {
        dialog.open("save-dialog", { user, project });
    };

    const onOpenClick = () => {
        dialog.open("projects-dialog", { user, projects });
    };

    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-3 font-normal transition-all">
                File
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem onClick={onSaveClick}>
                    <Save />
                    Save...
                    <MenubarShortcut>⌘S</MenubarShortcut>
                </MenubarItem>

                <a href="/spreadsheet">
                    <MenubarItem>
                        <Plus />
                        New
                    </MenubarItem>
                </a>

                <MenubarItem onClick={onOpenClick}>
                    <FolderClosed />
                    Open
                    <MenubarShortcut>⌘O</MenubarShortcut>
                </MenubarItem>

                <MenubarSeparator />

                <MenubarItem>
                    <Download />
                    Import
                </MenubarItem>

                <MenubarItem>
                    <Upload />
                    Export
                </MenubarItem>

                <MenubarSeparator />

                <MenubarItem>
                    <Settings />
                    Settings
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
                    <Undo2 />
                    Undo
                </MenubarItem>

                <MenubarItem>
                    <Redo2 />
                    Redo
                </MenubarItem>

                <MenubarSeparator />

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
    projects: Model.Project[];
}

const ProjectsMenu = ({ projects }: ProjectsMenuProps) => {
    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                Projects
            </MenubarTrigger>

            <MenubarContent>
                {projects.map((project) => (
                    <a href={`/spreadsheet/${project.id}`} key={project.id}>
                        <MenubarItem>
                            <FolderClosed />
                            {project.title}
                        </MenubarItem>
                    </a>
                ))}
            </MenubarContent>
        </MenubarMenu>
    );
};

const AccountMenu = () => {
    const [loading, setLoading] = useState(false);

    const signOut = async (event: any) => {
        event.preventDefault();

        setLoading(true);
        const supabase = getClientSupabase();
        await supabase.auth.signOut();
        window.location.reload();
    };

    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                Account
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem onClick={signOut} disabled={loading}>
                    <LogOut />
                    Sign out
                </MenubarItem>
            </MenubarContent>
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
    const spreadsheet = useSpreadsheet();
    const storage = useLocalStorage();

    const onSaveClick = () => {
        const data = JSON.stringify(spreadsheet.data);
        storage.set("spreadsheet", data);
    };

    const onClearClick = () => {
        storage.remove("spreadsheet");
    };

    const onLoadClick = () => {
        const data = storage.get("spreadsheet");
        if (!data) return;
        const spreadsheetData = JSON.parse(data);

        for (const [key, value] of Object.entries(spreadsheetData)) {
            const cellId = key as CellId;
            SpreadsheetData.update(cellId, value);
        }
    };

    return (
        <div className="flex w-full flex-row items-center gap-2 border-b p-2">
            <Button size="icon-sm" variant="ghost">
                <MenuIcon />
            </Button>

            <Menubar className="h-auto border-none p-0! shadow-none">
                <FileMenu user={user} project={project} projects={projects} />
                <EditMenu />
                {projects.length > 0 && <ProjectsMenu projects={projects} />}
                <AccountMenu />
                <HelpMenu />
            </Menubar>

            {/* <div className="flex-1" />

            <Button size="sm" variant="outline" onClick={onSaveClick}>
                Save
            </Button>

            <Button size="sm" variant="outline" onClick={onLoadClick}>
                Load
            </Button>

            <Button size="sm" variant="outline" onClick={onClearClick}>
                Clear
            </Button> */}
        </div>
    );
};
