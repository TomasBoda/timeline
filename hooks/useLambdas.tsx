"use client";

import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useState,
} from "react";

export interface Lambda {
    identifier: string;
    args: string[];
    body: string;
}

export type Lambdas = Map<string, Lambda>;

type LambdasContextType = {
    lambdas: Lambdas;
    create: (lambda: Lambda) => void;
    remove: (lambda: string) => void;
};

const LambdasContext = createContext<LambdasContextType | undefined>(undefined);

interface LambdasProviderProps {
    children: ReactNode;
    lambdas?: { [lambda: string]: Lambda };
}

export const LambdasProvider = ({
    children,
    ...props
}: LambdasProviderProps) => {
    const [lambdas, setLambdas] = useState<Lambdas>(() => {
        const newLambdas: Lambdas = new Map();
        if (!props.lambdas) return newLambdas;

        for (const [identifier, lambda] of Object.entries(props.lambdas)) {
            newLambdas.set(identifier, lambda);
        }

        return newLambdas;
    });

    const create = useCallback((lambda: Lambda) => {
        setLambdas((prev) => {
            const newLambdas = new Map(prev);
            newLambdas.set(lambda.identifier, lambda);
            return newLambdas;
        });
    }, []);

    const remove = useCallback((lambda: string) => {
        setLambdas((prev) => {
            const newLambdas = new Map(prev);
            newLambdas.delete(lambda);
            return newLambdas;
        });
    }, []);

    const values = { lambdas, create, remove };

    return (
        <LambdasContext.Provider value={values}>
            {children}
        </LambdasContext.Provider>
    );
};

export const useLambdas = () => {
    const context = useContext(LambdasContext);

    if (!context) {
        throw new Error("useLambdas must be used within a LambdasContext");
    }

    return context;
};
