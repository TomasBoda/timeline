"use client";

import {
    createContext,
    ReactNode,
    RefObject,
    useContext,
    useRef,
    useState,
} from "react";

type FormulaContextType = {
    value: string;
    setValue: (value: string) => void;
    ref: RefObject<HTMLInputElement>;
};

const FormulaContext = createContext<FormulaContextType | undefined>(undefined);

export const FormulaProvider = ({ children }: { children: ReactNode }) => {
    const ref = useRef<HTMLInputElement>(null);
    const [formula, setFormula] = useState<string>("");

    const values = { value: formula, setValue: setFormula, ref };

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
