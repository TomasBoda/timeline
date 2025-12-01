"use client";

import { Model } from "@/api/model";
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandShortcut,
} from "@/components/ui/command";
import { FolderClosed, Plus, Save } from "lucide-react";
import { createContext, ReactNode, useContext, useState } from "react";
import { useDialog } from "./useDialog";

type CommandContextType = {
    open: (projects?: Model.Project[]) => void;
    close: () => void;
};

const CommandContext = createContext<CommandContextType | undefined>(undefined);

interface CommandProviderProps {
    user?: Model.User;
    project?: Model.Project;
    children: ReactNode;
}

export const CommandProvider = ({
    children,
    user,
    project,
}: CommandProviderProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [projects, setProjects] = useState<Model.Project[]>([]);

    const dialog = useDialog();

    const open = (projects?: Model.Project[]) => {
        setIsOpen(true);
        setProjects(projects ?? []);
    };

    const close = () => {
        setIsOpen(false);
    };

    const onSaveProjectClick = () => {
        setIsOpen(false);
        dialog.open("save-dialog", { user, project });
    };

    const values = { open, close };

    return (
        <CommandContext.Provider value={values}>
            {children}

            <CommandDialog open={isOpen} onOpenChange={setIsOpen}>
                <CommandInput placeholder="Type a command or search..." />

                <CommandList>
                    <CommandEmpty>No results found.</CommandEmpty>

                    <CommandGroup heading="Projects">
                        {projects.map((project) => (
                            <a
                                href={`/spreadsheet/${project.id}`}
                                key={project.id}
                            >
                                <CommandItem>
                                    <FolderClosed />
                                    <span>{project.title}</span>
                                </CommandItem>
                            </a>
                        ))}
                    </CommandGroup>

                    <CommandGroup heading="Suggestions">
                        <CommandItem asChild>
                            <div onClick={onSaveProjectClick}>
                                <Save />
                                <span>Save project</span>
                                <CommandShortcut>⌘S</CommandShortcut>
                            </div>
                        </CommandItem>

                        <CommandItem asChild>
                            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                            <a href="/spreadsheet">
                                <Plus />
                                <span>New project</span>
                                <CommandShortcut>⌘B</CommandShortcut>
                            </a>
                        </CommandItem>

                        {/* <CommandItem>
                            <Settings />
                            <span>Settings</span>
                            <CommandShortcut>⌘S</CommandShortcut>
                        </CommandItem> */}
                    </CommandGroup>
                </CommandList>
            </CommandDialog>
        </CommandContext.Provider>
    );
};

export const useCommand = () => {
    const context = useContext(CommandContext);

    if (!context) {
        throw new Error("useCommand must be used within a CommandContext");
    }

    return context;
};
