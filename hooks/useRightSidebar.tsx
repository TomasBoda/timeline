"use client";

import {
    createContext,
    ReactNode,
    useContext,
    useState,
    useCallback,
} from "react";

type RightSidebarContextType = {
    isOpen: boolean;
    toggle: () => void;
    open: () => void;
    close: () => void;
};

const RightSidebarContext = createContext<RightSidebarContextType | undefined>(
    undefined,
);

export function RightSidebarProvider({
    content,
    sidebar,
    defaultOpen = false,
}: {
    content: ReactNode;
    sidebar: ReactNode;
    defaultOpen?: boolean;
}) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    const toggle = useCallback(() => {
        setIsOpen((prev) => !prev);
    }, []);

    const open = useCallback(() => {
        setIsOpen(true);
    }, []);

    const close = useCallback(() => {
        setIsOpen(false);
    }, []);

    const value = { isOpen, toggle, open, close };

    return (
        <RightSidebarContext.Provider value={value}>
            <div
                className="grid h-screen w-screen flex-1 grid-cols-[1fr_550px] overflow-hidden"
                style={{
                    width: isOpen ? "100vw" : "calc(100vw + 550px)",
                    transition: "width 200ms linear",
                }}
            >
                <div className="flex w-full min-w-0 flex-1 flex-col overflow-hidden">
                    {content}
                </div>

                <div className="bg-background w-full shrink-0 overflow-auto border-l transition-all duration-300 ease-in-out">
                    {sidebar}
                </div>
            </div>
        </RightSidebarContext.Provider>
    );
}

export const useRightSidebar = () => {
    const context = useContext(RightSidebarContext);

    if (!context) {
        throw new Error(
            "useRightSidebar must be used within a RightSidebarProvider",
        );
    }

    return context;
};
