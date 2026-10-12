"use client";

import { Model } from "@/api/model";
import { AliasesDialog } from "@/components/dialogs/aliases/aliases.dialog";
import { NewAliasDialog } from "@/components/dialogs/aliases/new-alias.dialog";
import { SignOutDialog } from "@/components/dialogs/auth/sign-out.dialog";
import { DatasetsDialog } from "@/components/dialogs/datasets/datasets.dialog";
import { DeleteDatasetDialog } from "@/components/dialogs/datasets/delete-dataset.dialog";
import { NewDatasetDialog } from "@/components/dialogs/datasets/new-dataset.dialog";
import { ExportDialog } from "@/components/dialogs/export.dialog";
import { FunctionsDialog } from "@/components/dialogs/functions.dialog";
import { GraphDialog } from "@/components/dialogs/graph.dialog";
import { ImportDialog } from "@/components/dialogs/import.dialog";
import { LambdasDialog } from "@/components/dialogs/lambdas/lambdas.dialog";
import { NewLambdaDialog } from "@/components/dialogs/lambdas/new-lambda.dialog";
import { OnboardingDialog } from "@/components/dialogs/onboarding.dialog";
import { CloneProjectDialog } from "@/components/dialogs/project/clone-project.dialog";
import { CreateProjectDialog } from "@/components/dialogs/project/create-project.dialog";
import { DeleteProjectDialog } from "@/components/dialogs/project/delete-project.dialog";
import { DuplicateProjectDialog } from "@/components/dialogs/project/duplicate-project.dialog";
import { UpdateProjectDialog } from "@/components/dialogs/project/update-project.dialog";
import { SettingsDialog } from "@/components/dialogs/settings.dialog";
import { DeleteSheetDialog } from "@/components/dialogs/sheets/delete-sheet.dialog";
import { RenameSheetDialog } from "@/components/dialogs/sheets/rename-sheet.dialog";
import { SimulationDialog } from "@/components/dialogs/simulation.dialog";
import { Dialog } from "@/components/ui/dialog";
import {
    ComponentType,
    createContext,
    ReactNode,
    useContext,
    useState,
} from "react";

export const DIALOGS = {
    ONBOARDING: "onboarding-dialog",

    AUTH: {
        SIGN_OUT: "sign-out-dialog",
    },

    PROJECT: {
        CREATE: "create-project-dialog",
        UPDATE: "update-project-dialog",
        CLONE: "clone-project-dialog",
        DUPLICATE: "duplicate-project-dialog",
        DELETE: "delete-project-dialog",
    },

    DATASETS: {
        LIST: "datasets-dialog",
        NEW: "new-dataset-dialog",
        DELETE: "delete-dataset-dialog",
    },

    ALIASES: {
        LIST: "aliases-dialog",
        NEW: "new-alias-dialog",
    },

    LAMBDAS: {
        NEW: "new-lambda-dialog",
        LIST: "lambdas-dialog",
    },

    SHEETS: {
        RENAME: "rename-sheet-dialog",
        DELETE: "delete-sheet-dialog",
    },

    IMPORT: "import-dialog",
    EXPORT: "export-dialog",

    GRAPH: "graph-dialog",
    FUNCTIONS: "functions-dialog",
    SIMULATION: "simulation-dialog",

    SETTINGS: "settings-dialog",
};

export type DialogDefinitions = {
    [DIALOGS.ONBOARDING]: {
        component: ComponentType;
        props: undefined;
    };

    [DIALOGS.AUTH.SIGN_OUT]: {
        component: ComponentType;
        props: undefined;
    };

    [DIALOGS.PROJECT.CREATE]: {
        component: ComponentType<{ user: Model.User }>;
        props: { user: Model.User };
    };
    [DIALOGS.PROJECT.UPDATE]: {
        component: ComponentType<{ user: Model.User; project: Model.Project }>;
        props: { user: Model.User; project: Model.Project };
    };
    [DIALOGS.PROJECT.CLONE]: {
        component: ComponentType<{ user: Model.User; project: Model.Project }>;
        props: { user: Model.User; project: Model.Project };
    };
    [DIALOGS.PROJECT.DUPLICATE]: {
        component: ComponentType<{
            user: Model.User;
            project: Model.Project;
        }>;
        props: {
            user: Model.User;
            project: Model.Project;
        };
    };
    [DIALOGS.PROJECT.DELETE]: {
        component: ComponentType<{
            project: Model.ProjectPartial;
            callback?: () => void;
        }>;
        props: { project: Model.ProjectPartial; callback?: () => void };
    };

    [DIALOGS.DATASETS.LIST]: {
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
    [DIALOGS.DATASETS.NEW]: {
        component: ComponentType<{
            user: Model.User;
            project: Model.Project;
            filename: string;
            data: Model.DatasetData;
        }>;
        props: {
            user: Model.User;
            project: Model.Project;
            filename: string;
            data: Model.DatasetData;
        };
    };
    [DIALOGS.DATASETS.DELETE]: {
        component: ComponentType<{ dataset: Model.Dataset }>;
        props: { dataset: Model.Dataset };
    };

    [DIALOGS.ALIASES.LIST]: {
        component: ComponentType;
        props: undefined;
    };
    [DIALOGS.ALIASES.NEW]: {
        component: ComponentType;
        props: undefined;
    };

    [DIALOGS.LAMBDAS.LIST]: {
        component: ComponentType;
        props: undefined;
    };
    [DIALOGS.LAMBDAS.NEW]: {
        component: ComponentType;
        props: undefined;
    };

    [DIALOGS.SHEETS.RENAME]: {
        component: ComponentType<{ sheet: string }>;
        props: { sheet: string };
    };
    [DIALOGS.SHEETS.DELETE]: {
        component: ComponentType<{ sheet: string }>;
        props: { sheet: string };
    };

    [DIALOGS.IMPORT]: {
        component: ComponentType;
        props: undefined;
    };
    [DIALOGS.EXPORT]: {
        component: ComponentType;
        props: undefined;
    };

    [DIALOGS.GRAPH]: {
        component: ComponentType<{ id?: string }>;
        props: { id?: string };
    };
    [DIALOGS.FUNCTIONS]: {
        component: ComponentType;
        props: undefined;
    };
    [DIALOGS.SIMULATION]: {
        component: ComponentType;
        props: undefined;
    };

    [DIALOGS.SETTINGS]: {
        component: ComponentType<{ user: Model.User }>;
        props: { user: Model.User };
    };
};

export const dialogRegistry: {
    [K in keyof DialogDefinitions]: DialogDefinitions[K]["component"];
} = {
    [DIALOGS.ONBOARDING]: OnboardingDialog,

    [DIALOGS.AUTH.SIGN_OUT]: SignOutDialog,

    [DIALOGS.PROJECT.CREATE]: CreateProjectDialog,
    [DIALOGS.PROJECT.UPDATE]: UpdateProjectDialog,
    [DIALOGS.PROJECT.CLONE]: CloneProjectDialog,
    [DIALOGS.PROJECT.DUPLICATE]: DuplicateProjectDialog,
    [DIALOGS.PROJECT.DELETE]: DeleteProjectDialog,

    [DIALOGS.DATASETS.LIST]: DatasetsDialog,
    [DIALOGS.DATASETS.NEW]: NewDatasetDialog,
    [DIALOGS.DATASETS.DELETE]: DeleteDatasetDialog,

    [DIALOGS.ALIASES.LIST]: AliasesDialog,
    [DIALOGS.ALIASES.NEW]: NewAliasDialog,

    [DIALOGS.LAMBDAS.LIST]: LambdasDialog,
    [DIALOGS.LAMBDAS.NEW]: NewLambdaDialog,

    [DIALOGS.SHEETS.RENAME]: RenameSheetDialog,
    [DIALOGS.SHEETS.DELETE]: DeleteSheetDialog,

    [DIALOGS.IMPORT]: ImportDialog,
    [DIALOGS.EXPORT]: ExportDialog,

    [DIALOGS.GRAPH]: GraphDialog,
    [DIALOGS.FUNCTIONS]: FunctionsDialog,
    [DIALOGS.SIMULATION]: SimulationDialog,

    [DIALOGS.SETTINGS]: SettingsDialog,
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

interface DialogProviderProps {
    children: ReactNode;
    registry?: {
        [K in keyof DialogDefinitions]: DialogDefinitions[K]["component"];
    };
}

export function DialogProvider({
    children,
    registry = dialogRegistry,
}: DialogProviderProps) {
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

    const values = { open, close };

    return (
        <DialogContext.Provider value={values}>
            {children}
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                {ActiveDialog && (
                    <ActiveDialog {...(dialog!.props as any)} onClose={close} />
                )}
            </Dialog>
        </DialogContext.Provider>
    );
}

/** Hook that manages the global state of dialogs */
export const useDialog = () => {
    const context = useContext(DialogContext);

    if (!context) {
        throw new Error("useDialog must be used within a DialogProvider");
    }

    return context;
};
