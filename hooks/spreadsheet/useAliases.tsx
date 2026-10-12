"use client";

import { SheetCellId } from "@/core/types";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useState,
} from "react";

/** Type representing a map of aliases (alias identifier → sheet-qualified cell ID) */
export type Aliases = Map<string, SheetCellId>;

type CreateAliasFunction = (alias: string, cellId: SheetCellId) => void;
type RemoveAliasFunction = (alias: string) => void;
type SetAliasesFunction = (aliases: Aliases) => void;

type AliasesContextType = {
    aliases: Aliases;
    create: CreateAliasFunction;
    remove: RemoveAliasFunction;
    set: SetAliasesFunction;
};

const AliasesContext = createContext<AliasesContextType | undefined>(undefined);

interface AliasesProviderProps {
    children: ReactNode;
    aliases?: { [alias: string]: SheetCellId };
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

    /**
     * Creates a new alias for a spreadsheet cell
     * @param alias alias identifier
     * @param cellId sheet-qualified cell ID to assign the alias to
     */
    const create: CreateAliasFunction = useCallback(
        (alias: string, cellId: SheetCellId) => {
            setAliases((prev) => {
                const newAliases = new Map(prev);
                newAliases.set(alias, cellId);
                return newAliases;
            });
        },
        [],
    );

    /**
     * Remove an alias of a spreadsheet cell
     * @param alias alias identifier
     */
    const remove: RemoveAliasFunction = useCallback((alias: string) => {
        setAliases((prev) => {
            const newAliases = new Map(prev);
            newAliases.delete(alias);
            return newAliases;
        });
    }, []);

    /**
     * Replaces all aliases
     * @param aliases new aliases
     */
    const set: SetAliasesFunction = useCallback((aliases: Aliases) => {
        setAliases(new Map(aliases));
    }, []);

    const values = { aliases, create, remove, set };

    return (
        <AliasesContext.Provider value={values}>
            {children}
        </AliasesContext.Provider>
    );
};

/** Hook that manages the global state of spreadsheet aliases */
export const useAliases = () => {
    const context = useContext(AliasesContext);

    if (!context) {
        throw new Error("useAliases must be used within a AliasesContext");
    }

    return context;
};
