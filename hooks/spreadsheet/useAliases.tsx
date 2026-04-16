"use client";

import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useState,
} from "react";

/** Type representing a map of aliases */
export type Aliases = Map<string, CellId>;

type CreateAliasFunction = (alias: string, cellId: CellId) => void;
type RemoveAliasFunction = (alias: string) => void;

type AliasesContextType = {
    aliases: Aliases;
    create: CreateAliasFunction;
    remove: RemoveAliasFunction;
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

    /**
     * Creates a new alias for a spreadsheet cell
     * @param alias alias identifier
     * @param cellId cell ID to assign the alias to
     */
    const create: CreateAliasFunction = useCallback(
        (alias: string, cellId: CellId) => {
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

    const values = { aliases, create, remove };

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
