"use client";

import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";

export interface VisibleRange {
    rowStart: number;
    rowEnd: number;
    colStart: number;
    colEnd: number;
}

type VirtualizationContextType = {
    visibleRange: VisibleRange;
    setVisibleRange: (range: VisibleRange) => void;
};

const VirtualizationContext = createContext<
    VirtualizationContextType | undefined
>(undefined);

interface VirtualizationProviderProps {
    children: ReactNode;
}

export const VirtualizationProvider = ({
    children,
}: VirtualizationProviderProps) => {
    const [rowStart, setRowStart] = useState<number>(0);
    const [rowEnd, setRowEnd] = useState<number>(0);
    const [colStart, setColStart] = useState<number>(0);
    const [colEnd, setColEnd] = useState<number>(0);

    const visibleRange = useMemo(() => {
        return { rowStart, rowEnd, colStart, colEnd };
    }, [rowStart, rowEnd, colStart, colEnd]);

    const setVisibleRange = useCallback((range: VisibleRange) => {
        setRowStart(range.rowStart);
        setRowEnd(range.rowEnd);
        setColStart(range.colStart);
        setColEnd(range.colEnd);
    }, []);

    const values = {
        visibleRange,
        setVisibleRange,
    };

    return (
        <VirtualizationContext.Provider value={values}>
            {children}
        </VirtualizationContext.Provider>
    );
};

export const useVirtualization = () => {
    const context = useContext(VirtualizationContext);

    if (!context) {
        throw new Error(
            "useVirtualization must be used within a VirtualizationContext",
        );
    }

    return context;
};
