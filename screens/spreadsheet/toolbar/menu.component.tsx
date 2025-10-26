"use client";

import { Logo } from "@/components/logo.component";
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
import {
    Clipboard,
    Copy,
    Download,
    FolderClosed,
    FolderOpen,
    Github,
    GraduationCap,
    LogIn,
    LogOut,
    Plus,
    Redo2,
    RotateCcw,
    Save,
    Scissors,
    Settings,
    Sigma,
    Undo2,
    Upload,
    UserRound,
    Menu as MenuIcon,
} from "lucide-react";
import { SpreadsheetData } from "../spreadsheet.data";
import { CellId } from "../spreadsheet.model";

const FileMenu = () => {
    const dialog = useDialog();

    const onSaveClick = () => {
        dialog.open("save-dialog");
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

                <MenubarItem>
                    <Plus />
                    New
                </MenubarItem>

                <MenubarItem>
                    <FolderClosed />
                    Open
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

const ProjectsMenu = () => {
    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                Projects
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem>
                    <FolderOpen />
                    Browse
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};

const AccountMenu = () => {
    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-2 font-normal transition-all">
                Account
            </MenubarTrigger>

            <MenubarContent>
                <a href="/auth/sign-in">
                    <MenubarItem>
                        <LogIn />
                        Sign in
                    </MenubarItem>
                </a>

                <a href="/auth/sign-up">
                    <MenubarItem>
                        <UserRound />
                        Sign up
                    </MenubarItem>
                </a>

                <MenubarItem>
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

export const Menu = () => {
    const menuItems = [FileMenu, EditMenu, ProjectsMenu, AccountMenu, HelpMenu];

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
                {menuItems.map((MenuItem, index) => (
                    <MenuItem key={index} />
                ))}
            </Menubar>

            <div className="flex-1" />

            <Button size="sm" variant="outline" onClick={onSaveClick}>
                Save
            </Button>

            <Button size="sm" variant="outline" onClick={onLoadClick}>
                Load
            </Button>

            <Button size="sm" variant="outline" onClick={onClearClick}>
                Clear
            </Button>
        </div>
    );
};
