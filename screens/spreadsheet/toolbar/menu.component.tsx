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
import { useEffect, useState } from "react";
import { SpreadsheetData } from "../spreadsheet.data";
import { CellId } from "../spreadsheet.model";
import { Badge } from "@/components/ui/badge";

const FileMenu = () => {
    return (
        <MenubarMenu>
            <MenubarTrigger className="px-3 hover:bg-muted transition-all">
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
            <MenubarTrigger className="px-2 hover:bg-muted transition-all">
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

const InsertMenu = () => {
    return (
        <MenubarMenu>
            <MenubarTrigger className="px-2 hover:bg-muted transition-all">
                Insert
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem>Lorem ipsum</MenubarItem>
                <MenubarItem>Lorem ipsum</MenubarItem>
                <MenubarItem>Lorem ipsum</MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};

const FormatMenu = () => {
    return (
        <MenubarMenu>
            <MenubarTrigger className="px-2 hover:bg-muted transition-all">
                Format
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem>Lorem ipsum</MenubarItem>
                <MenubarItem>Lorem ipsum</MenubarItem>
                <MenubarItem>Lorem ipsum</MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    );
};

const AccountMenu = () => {
    return (
        <MenubarMenu>
            <MenubarTrigger className="px-2 hover:bg-muted transition-all">
                Account
            </MenubarTrigger>

            <MenubarContent>
                <MenubarItem>
                    <LogIn />
                    Sign in
                </MenubarItem>

                <MenubarItem>
                    <UserRound />
                    Sign up
                </MenubarItem>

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
            <MenubarTrigger className="px-2 hover:bg-muted transition-all">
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
    const menuItems = [
        FileMenu,
        EditMenu,
        InsertMenu,
        FormatMenu,
        AccountMenu,
        HelpMenu,
    ];

    const [cells, setCells] = useState<CellId[]>([]);

    useEffect(() => {
        const subscription = SpreadsheetData.observable().subscribe((data) => {
            setCells(Object.keys(data) as CellId[]);
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    return (
        <div className="w-full flex flex-row items-center p-2 pl-4 gap-2 border-b">
            <Logo />

            <Menubar className="border-none shadow-none p-0! h-auto">
                {menuItems.map((MenuItem, index) => (
                    <MenuItem key={index} />
                ))}
            </Menubar>

            <div className="flex-1" />

            <div className="flex flex-row items-center gap-2">
                {cells.map((cell) => (
                    <Badge variant="outline" key={cell}>
                        {cell}
                    </Badge>
                ))}
            </div>
        </div>
    );
};
