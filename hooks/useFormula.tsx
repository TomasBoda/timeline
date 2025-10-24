"use client";

import {
    createContext,
    ReactNode,
    RefObject,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";

type FormulaContextType = {
    value: string;
    setValue: (value: string) => void;
    focus: () => void;
    ref: RefObject<HTMLInputElement>;
    isFocused: boolean;
    setIsFocused: (isFocused: boolean) => void;
};

const FormulaContext = createContext<FormulaContextType | undefined>(undefined);

export const FormulaProvider = ({ children }: { children: ReactNode }) => {
    const ref = useRef<HTMLInputElement>(null);
    const [formula, setFormula] = useState<string>("");
    const [isFocused, setIsFocused] = useState<boolean>(false);

    const focus = () => {
        ref.current?.focus();
    };

    const values = {
        value: formula,
        setValue: setFormula,
        focus,
        ref,
        isFocused,
        setIsFocused,
    };

    return (
        <FormulaContext.Provider value={values}>
            {children}
        </FormulaContext.Provider>
    );
};

export const useFormula = () => {
    const context = useContext(FormulaContext);

    if (!context) {
        throw new Error("useFormula must be used within a FormulaContext");
    }

    return context;
};
