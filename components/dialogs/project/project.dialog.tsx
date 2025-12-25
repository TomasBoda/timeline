"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Field,
    FieldContent,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { createContext, ReactNode, useContext, useMemo, useState } from "react";

type ProjectDialogType = "create" | "update" | "clone" | "duplicate" | "delete";

interface ConfirmFunctionProps {
    title: string;
    description: string;
    isPublic: boolean;
    loading: {
        value: boolean;
        setValue: (loading: boolean) => void;
    };
}

type ConfirmFunction = (props: ConfirmFunctionProps) => Promise<void>;

interface ValueState<T> {
    value: T;
    setValue: (value: T) => void;
}

// dialog context

type ProjectDialogContextType = {
    dialogTitle: string;
    dialogDescription: string;
    buttonText: string;

    title: ValueState<string>;
    description: ValueState<string>;
    isPublic: ValueState<boolean>;

    loading: boolean;
    onConfirm: () => Promise<void>;
};

const ProjectDialogContext = createContext<
    ProjectDialogContextType | undefined
>(undefined);

interface ProjectDialogProviderProps {
    type: ProjectDialogType;
    onConfirm: ConfirmFunction;
    defaultTitle: string;
    defaultDescription: string;
    defaultIsPublic: boolean;
    children?: ReactNode;
}

export const ProjectDialogProvider = ({
    type,
    onConfirm,
    defaultTitle,
    defaultDescription,
    defaultIsPublic,
    children,
}: ProjectDialogProviderProps) => {
    const [title, setTitle] = useState(defaultTitle);
    const [description, setDescription] = useState(defaultDescription);
    const [isPublic, setIsPublic] = useState(defaultIsPublic);
    const [loading, setLoading] = useState(false);

    const dialogTitle = useMemo(() => {
        switch (type) {
            case "create":
                return "New project";
            case "update":
                return "Update project";
            case "clone":
                return "Clone project";
            case "duplicate":
                return "Duplicate project";
            case "delete":
                return "Delete project";
        }
    }, [type]);

    const dialogDescription = useMemo(() => {
        switch (type) {
            case "create":
                return "Create a new spreadsheet project.";
            case "update":
                return "Update your spreadsheet project.";
            case "clone":
                return "Clone this spreadsheet project.";
            case "duplicate":
                return "Duplicate this spreadsheet project.";
            case "delete":
                return "Do you really want to delete this project?";
        }
    }, [type]);

    const buttonText = useMemo(() => {
        switch (type) {
            case "create":
                return "Save";
            case "update":
                return "Update";
            case "clone":
                return "Clone";
            case "duplicate":
                return "Duplicate";
            case "delete":
                return "Delete";
        }
    }, [type]);

    const values = {
        dialogTitle,
        dialogDescription,
        buttonText,

        title: { value: title, setValue: setTitle },
        description: { value: description, setValue: setDescription },
        isPublic: { value: isPublic, setValue: setIsPublic },

        loading,
        onConfirm: async () => {
            await onConfirm({
                title,
                description,
                isPublic,
                loading: { value: loading, setValue: setLoading },
            });
        },
    };

    return (
        <ProjectDialogContext.Provider value={values}>
            {children}
        </ProjectDialogContext.Provider>
    );
};

export const useProjectDialog = () => {
    const context = useContext(ProjectDialogContext);

    if (!context) {
        throw new Error(
            "useProjectDialog must be used within a ProjectDialogContext",
        );
    }

    return context;
};

// dialog contents

interface ContentProps {
    type: ProjectDialogType;
    onConfirm: ConfirmFunction;
    defaultTitle?: string;
    defaultDescription?: string;
    defaultIsPublic?: boolean;
    children?: ReactNode;
}

const Content = ({
    type,
    onConfirm,
    defaultTitle = "",
    defaultDescription = "",
    defaultIsPublic = true,
    children,
}: ContentProps) => {
    return (
        <ProjectDialogProvider
            type={type}
            onConfirm={onConfirm}
            defaultTitle={defaultTitle}
            defaultDescription={defaultDescription}
            defaultIsPublic={defaultIsPublic}
        >
            <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
                {children}
            </DialogContent>
        </ProjectDialogProvider>
    );
};

const Header = () => {
    const { dialogTitle, dialogDescription } = useProjectDialog();

    return (
        <DialogHeader>
            <DialogTitle>{dialogTitle}</DialogTitle>
            <DialogDescription>{dialogDescription}</DialogDescription>
        </DialogHeader>
    );
};

const Footer = () => {
    const { buttonText, loading, onConfirm } = useProjectDialog();

    return (
        <DialogFooter>
            <DialogClose asChild>
                <Button variant="outline" className="rounded-full">
                    Cancel
                </Button>
            </DialogClose>

            <Button
                onClick={onConfirm}
                disabled={loading}
                className="rounded-full"
            >
                {loading && <Spinner />}
                {buttonText}
            </Button>
        </DialogFooter>
    );
};

const NameInput = () => {
    const { title } = useProjectDialog();

    return (
        <Field className="gap-2">
            <FieldLabel>Name</FieldLabel>

            <Input
                type="text"
                placeholder="Name"
                value={title.value}
                onChange={(e) => title.setValue(e.target.value)}
            />
        </Field>
    );
};

const DescriptionInput = () => {
    const { description } = useProjectDialog();

    return (
        <Field className="gap-2">
            <FieldLabel>Description</FieldLabel>

            <Textarea
                placeholder="Description"
                className="h-25 resize-none"
                value={description.value}
                onChange={(e) => description.setValue(e.target.value)}
            />
        </Field>
    );
};

const SharingInput = () => {
    const { isPublic } = useProjectDialog();

    return (
        <Field className="gap-2">
            <FieldLabel>Sharing</FieldLabel>

            <FieldContent>
                <Label className="hover:bg-accent/50 flex items-start gap-3 rounded-lg border p-3 has-aria-checked:border-[rgb(140,108,209)] has-aria-checked:bg-[rgba(140,108,209,0.1)] dark:has-aria-checked:border-blue-900 dark:has-aria-checked:bg-blue-950">
                    <Checkbox
                        defaultChecked={isPublic.value}
                        onCheckedChange={(value) =>
                            isPublic.setValue(value as boolean)
                        }
                        className="data-[state=checked]:border-[rgb(140,108,209)] data-[state=checked]:bg-[rgb(140,108,209)] data-[state=checked]:text-white dark:data-[state=checked]:border-[rgb(140,108,209)] dark:data-[state=checked]:bg-blue-700"
                    />

                    <div className="grid gap-1.5 font-normal">
                        <p className="text-sm leading-none font-medium">
                            Public access
                        </p>
                        <p className="text-muted-foreground text-sm">
                            Enable public access using a link.
                        </p>
                    </div>
                </Label>
            </FieldContent>
        </Field>
    );
};

const Inputs = () => {
    return (
        <FieldGroup className="gap-3">
            <NameInput />
            <DescriptionInput />
            <SharingInput />
        </FieldGroup>
    );
};

const createConfirmFunction = (onConfirm: ConfirmFunction) => {
    return async (props: ConfirmFunctionProps) => {
        await onConfirm(props);
    };
};

export const ProjectDialog = {
    Content,
    Header,
    Footer,
    Inputs,
    createConfirmFunction,
};
