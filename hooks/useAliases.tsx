"use client";

import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useState,
} from "react";

export type Aliases = Map<string, CellId>;

type AliasesContextType = {
    aliases: Aliases;
    create: (alias: string, cellId: CellId) => void;
    remove: (alias: string) => void;
};

const AliasesContext = createContext<AliasesContextType | undefined>(undefined);

interface AliasesProviderProps {
    children: ReactNode;
    aliases?: { [alias: string]: CellId };
}

export const AliasesProvider = ({
    children,
    ...props
}: AliasesProviderProps) => {
    const [aliases, setAliases] = useState<Aliases>(() => {
        const newAliases: Aliases = new Map();
        if (!props.aliases) return newAliases;

        for (const [alias, cellId] of Object.entries(props.aliases)) {
            newAliases.set(alias, cellId);
        }

        return newAliases;
    });

    const create = useCallback((alias: string, cellId: CellId) => {
        setAliases((prev) => {
            const newAliases = new Map(prev);
            newAliases.set(alias, cellId);
            return newAliases;
        });
    }, []);

    const remove = useCallback((alias: string) => {
        setAliases((prev) => {
            const newAliases = new Map(prev);
            newAliases.delete(alias);
            return newAliases;
        });
    }, []);

    const values = { aliases, create, remove };

    return (
        <AliasesContext.Provider value={values}>
            {children}
        </AliasesContext.Provider>
    );
};

export const useAliases = () => {
    const context = useContext(AliasesContext);

    if (!context) {
        throw new Error("useAliases must be used within a AliasesContext");
    }

    return context;
};
