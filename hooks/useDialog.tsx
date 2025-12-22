"use client";

import { Model } from "@/api/model";
import { AliasesDialog } from "@/components/dialogs/aliases.dialog";
import { CreateGraphDialog } from "@/components/dialogs/create-graph.dialog";
import { CreateLambdaDialog } from "@/components/dialogs/create-lambda.dialog";
import { DatasetsDialog } from "@/components/dialogs/datasets.dialog";
import { DeleteDatasetDialog } from "@/components/dialogs/delete-dataset.dialog";
import { DeleteProjectDialog } from "@/components/dialogs/delete-project.dialog";
import { DuplicateDialog } from "@/components/dialogs/duplicate.dialog";
import { ExportDialog } from "@/components/dialogs/export.dialog";
import { FunctionsDialog } from "@/components/dialogs/functions.dialog";
import { ImportDialog } from "@/components/dialogs/import.dialog";
import { LambdasDialog } from "@/components/dialogs/lambdas.dialog";
import { NewAliasDialog } from "@/components/dialogs/new-alias.dialog";
import { NewDatasetDialog } from "@/components/dialogs/new-dataset.dialog";
import { SaveProjectDialog } from "@/components/dialogs/save-project.dialog";
import { SettingsDialog } from "@/components/dialogs/settings.dialog";
import { SignInDialog } from "@/components/dialogs/sign-in.dialog";
import { SignOutDialog } from "@/components/dialogs/sign-out.dialog";
import { SimulationDialog } from "@/components/dialogs/simulation.dialog";
import { Dialog } from "@/components/ui/dialog";
import {
    ComponentType,
    createContext,
    ReactNode,
    useContext,
    useState,
} from "react";

export type DialogDefinitions = {
    "settings-dialog": {
        component: ComponentType<{ user?: Model.User }>;
        props: { user?: Model.User };
    };
    "save-project-dialog": {
        component: ComponentType<{ user: Model.User; project?: Model.Project }>;
        props: { user: Model.User; project?: Model.Project };
    };
    "duplicate-dialog": {
        component: ComponentType<{
            user: Model.User;
            project: Model.Project;
            datasets: Model.Dataset[];
        }>;
        props: {
            user: Model.User;
            project: Model.Project;
            datasets: Model.Dataset[];
        };
    };
    "sign-in-dialog": {
        component: ComponentType;
        props: undefined;
    };
    "sign-out-dialog": {
        component: ComponentType;
        props: undefined;
    };
    "functions-dialog": {
        component: ComponentType;
        props: undefined;
    };
    "delete-project-dialog": {
        component: ComponentType<{ project: Model.Project }>;
        props: { project: Model.Project };
    };
    "simulation-dialog": {
        component: ComponentType;
        props: undefined;
    };
    "export-dialog": {
        component: ComponentType;
        props: undefined;
    };
    "import-dialog": {
        component: ComponentType;
        props: undefined;
    };
    "datasets-dialog": {
        component: ComponentType<{
            user?: Model.User;
            project: Model.Project;
            datasets: Model.Dataset[];
        }>;
        props: {
            user?: Model.User;
            project: Model.Project;
            datasets: Model.Dataset[];
        };
    };
    "new-dataset-dialog": {
        component: ComponentType<{
            user: Model.User;
            project: Model.Project;
        }>;
        props: {
            user: Model.User;
            project: Model.Project;
        };
    };
    "delete-dataset-dialog": {
        component: ComponentType<{ dataset: Model.Dataset }>;
        props: { dataset: Model.Dataset };
    };
    "aliases-dialog": {
        component: ComponentType;
        props: undefined;
    };
    "new-alias-dialog": {
        component: ComponentType;
        props: undefined;
    };
    "create-graph-dialog": {
        component: ComponentType<{ id?: string }>;
        props: { id?: string };
    };
    "lambdas-dialog": {
        component: ComponentType;
        props: undefined;
    };
    "create-lambda-dialog": {
        component: ComponentType;
        props: undefined;
    };
};

export const dialogRegistry: {
    [K in keyof DialogDefinitions]: DialogDefinitions[K]["component"];
} = {
    "settings-dialog": SettingsDialog,
    "save-project-dialog": SaveProjectDialog,
    "duplicate-dialog": DuplicateDialog,
    "sign-in-dialog": SignInDialog,
    "sign-out-dialog": SignOutDialog,
    "functions-dialog": FunctionsDialog,
    "delete-project-dialog": DeleteProjectDialog,
    "simulation-dialog": SimulationDialog,
    "export-dialog": ExportDialog,
    "import-dialog": ImportDialog,
    "datasets-dialog": DatasetsDialog,
    "new-dataset-dialog": NewDatasetDialog,
    "delete-dataset-dialog": DeleteDatasetDialog,
    "aliases-dialog": AliasesDialog,
    "new-alias-dialog": NewAliasDialog,
    "create-graph-dialog": CreateGraphDialog,
    "lambdas-dialog": LambdasDialog,
    "create-lambda-dialog": CreateLambdaDialog,
};

type DialogKey = keyof DialogDefinitions;

type DialogState<K extends DialogKey = any> = {
    key: K;
    props: DialogDefinitions[K]["props"];
} | null;

type DialogContextType = {
    open: <K extends DialogKey>(
        key: K,
        props?: DialogDefinitions[K]["props"],
    ) => void;
    close: () => void;
};

const DialogContext = createContext<DialogContextType | undefined>(undefined);

export function DialogProvider({
    children,
    registry = dialogRegistry,
}: {
    children: ReactNode;
    registry?: {
        [K in keyof DialogDefinitions]: DialogDefinitions[K]["component"];
    };
}) {
    const [dialog, setDialog] = useState<DialogState>(null);
    const [isOpen, setIsOpen] = useState(false);

    const open = <K extends DialogKey>(
        key: K,
        props?: DialogDefinitions[K]["props"],
    ) => {
        setDialog({ key, props });
        setIsOpen(true);
    };

    const close = () => {
        setIsOpen(false);
        setTimeout(() => setDialog(null), 200);
    };

    const ActiveDialog =
        dialog?.key && registry[dialog.key as DialogKey]
            ? registry[dialog.key as DialogKey]
            : null;

    const value = { open, close };

    return (
        <DialogContext.Provider value={value}>
            {children}
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                {ActiveDialog && (
                    <ActiveDialog {...(dialog!.props as any)} onClose={close} />
                )}
            </Dialog>
        </DialogContext.Provider>
    );
}

export const useDialog = () => {
    const context = useContext(DialogContext);
    if (!context)
        throw new Error("useDialog must be used within a DialogProvider");
    return context;
};
