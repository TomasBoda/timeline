"use client";

import { Model } from "@/api/model";
import { DeleteDialog } from "@/components/dialogs/delete.dialog";
import { ExportDialog } from "@/components/dialogs/export.dialog";
import { FunctionsDialog } from "@/components/dialogs/functions.dialog";
import { ImportDialog } from "@/components/dialogs/import.dialog";
import { SaveDialog } from "@/components/dialogs/save.dialog";
import { SignInDialog } from "@/components/dialogs/sign-in.dialog";
import { SignOutDialog } from "@/components/dialogs/sign-out.dialog";
import { SimulationDialog } from "@/components/dialogs/simulation.dialog";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
    ComponentType,
    createContext,
    ReactNode,
    useContext,
    useState,
} from "react";

export type DialogDefinitions = {
    "save-dialog": {
        component: ComponentType<{ user: Model.User; project?: Model.Project }>;
        props: { user: Model.User; project?: Model.Project };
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
    "delete-dialog": {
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
};

export const dialogRegistry: {
    [K in keyof DialogDefinitions]: DialogDefinitions[K]["component"];
} = {
    "save-dialog": SaveDialog,
    "sign-in-dialog": SignInDialog,
    "sign-out-dialog": SignOutDialog,
    "functions-dialog": FunctionsDialog,
    "delete-dialog": DeleteDialog,
    "simulation-dialog": SimulationDialog,
    "export-dialog": ExportDialog,
    "import-dialog": ImportDialog,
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

    const value = { open, close };

    const ActiveDialog =
        dialog?.key && registry[dialog.key as DialogKey]
            ? registry[dialog.key as DialogKey]
            : null;

    return (
        <DialogContext.Provider value={value}>
            {children}
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
                    {ActiveDialog && (
                        <ActiveDialog
                            {...(dialog!.props as any)}
                            onClose={close}
                        />
                    )}
                </DialogContent>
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
