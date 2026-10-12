"use client";

import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useState,
} from "react";

/** Type representing a lambda function */
export interface Lambda {
    /** Lambda function identifier */
    identifier: string;
    /** Lambda function arguments */
    args: string[];
    /** Lambda function body */
    body: string;
}

/** Type representing a map of lambda functions */
export type Lambdas = Map<string, Lambda>;

type CreateLambdaFunction = (lambda: Lambda) => void;
type RemoveLambdaFunction = (lambda: string) => void;
type SetLambdasFunction = (lambdas: Lambdas) => void;

type LambdasContextType = {
    lambdas: Lambdas;
    create: CreateLambdaFunction;
    remove: RemoveLambdaFunction;
    set: SetLambdasFunction;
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

    /**
     * Creates a new lambda function
     * @param lambda lambda function to create
     */
    const create: CreateLambdaFunction = useCallback((lambda: Lambda) => {
        setLambdas((prev) => {
            const newLambdas = new Map(prev);
            newLambdas.set(lambda.identifier, lambda);
            return newLambdas;
        });
    }, []);

    /**
     * Remove a lambda function
     * @param lambda lambda function identifier
     */
    const remove: RemoveLambdaFunction = useCallback((lambda: string) => {
        setLambdas((prev) => {
            const newLambdas = new Map(prev);
            newLambdas.delete(lambda);
            return newLambdas;
        });
    }, []);

    /**
     * Replaces all lambda functions
     * @param lambdas new lambda functions
     */
    const set: SetLambdasFunction = useCallback((lambdas: Lambdas) => {
        setLambdas(new Map(lambdas));
    }, []);

    const values = { lambdas, create, remove, set };

    return (
        <LambdasContext.Provider value={values}>
            {children}
        </LambdasContext.Provider>
    );
};

/** Hook that manages the global state of spreadsheet lambdas */
export const useLambdas = () => {
    const context = useContext(LambdasContext);

    if (!context) {
        throw new Error("useLambdas must be used within a LambdasContext");
    }

    return context;
};
