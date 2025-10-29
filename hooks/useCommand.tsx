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
import { FolderClosed, Plus, Save, Settings } from "lucide-react";
import { createContext, ReactNode, useContext, useState } from "react";

type CommandContextType = {
    open: (projects?: Model.Project[]) => void;
    close: () => void;
};

const CommandContext = createContext<CommandContextType | undefined>(undefined);

export const CommandProvider = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [projects, setProjects] = useState<Model.Project[]>([]);

    const open = (projects?: Model.Project[]) => {
        setIsOpen(true);
        setProjects(projects ?? []);
    };

    const close = () => {
        setIsOpen(false);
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
                        <CommandItem>
                            <Save />
                            <span>Save project</span>
                            <CommandShortcut>⌘S</CommandShortcut>
                        </CommandItem>

                        <CommandItem>
                            <Plus />
                            <span>New project</span>
                            <CommandShortcut>⌘B</CommandShortcut>
                        </CommandItem>

                        <CommandItem>
                            <Settings />
                            <span>Settings</span>
                            <CommandShortcut>⌘S</CommandShortcut>
                        </CommandItem>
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
