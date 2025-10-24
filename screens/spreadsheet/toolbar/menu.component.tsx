"use client";

import { Logo } from "@/components/logo.component";
import {
    Menubar,
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarTrigger,
} from "@/components/ui/menubar";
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
    Scissors,
    Settings,
    Sigma,
    Undo2,
    Upload,
    UserRound,
} from "lucide-react";

const FileMenu = () => {
    return (
        <MenubarMenu>
            <MenubarTrigger className="hover:bg-muted px-3 transition-all">
                File
            </MenubarTrigger>

            <MenubarContent>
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
            <MenubarTrigger className="hover:bg-muted px-2 transition-all">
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
            <MenubarTrigger className="hover:bg-muted px-2 transition-all">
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
            <MenubarTrigger className="hover:bg-muted px-2 transition-all">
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
            <MenubarTrigger className="hover:bg-muted px-2 transition-all">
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

    return (
        <div className="flex w-full flex-row items-center gap-2 border-b p-2 pl-4">
            <Logo />
            <Menubar className="h-auto border-none p-0! shadow-none">
                {menuItems.map((MenuItem, index) => (
                    <MenuItem key={index} />
                ))}
            </Menubar>
        </div>
    );
};
