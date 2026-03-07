"use client";

import {
    createContext,
    ReactNode,
    RefObject,
    useCallback,
    useContext,
    useRef,
    useState,
} from "react";

type FormulaContextType = {
    value: string;
    setValue: (value: string) => void;
    focus: () => void;
    ref: RefObject<HTMLInputElement | null>;
    isFocused: boolean;
    setIsFocused: (isFocused: boolean) => void;
};

const FormulaContext = createContext<FormulaContextType | undefined>(undefined);

export const FormulaProvider = ({ children }: { children: ReactNode }) => {
    const ref = useRef<HTMLInputElement>(null);

    const [formula, setFormula] = useState<string>("");
    const [isFocused, setIsFocused] = useState<boolean>(false);

    const focus = useCallback(() => {
        ref.current?.focus();
    }, [ref]);

    const value = formula;
    const setValue = setFormula;

    const values = {
        ref,
        value,
        setValue,
        focus,
        isFocused,
        setIsFocused,
    };

    return (
        <FormulaContext.Provider value={values}>
            {children}
        </FormulaContext.Provider>
    );
};

/** Hook that manages the global formula input state */
export const useFormula = () => {
    const context = useContext(FormulaContext);

    if (!context) {
        throw new Error("useFormula must be used within a FormulaContext");
    }

    return context;
};
