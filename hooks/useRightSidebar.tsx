"use client";

import { Model } from "@/api/model";
import { GraphSidebar } from "@/components/sidebars/graph.sidebar";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useState,
} from "react";
import { useTour } from "./useTour";

export type RightSidebarType = "graph";

type RightSidebarContextType = {
    isOpen: boolean;
    toggle: (type: RightSidebarType) => void;
    close: () => void;
};

const RightSidebarContext = createContext<RightSidebarContextType | undefined>(
    undefined,
);
interface RightSidebarProviderProps {
    user?: Model.User;
    topContent?: ReactNode;
    sidebarContent: ReactNode;
    defaultOpen?: boolean;
}

export function RightSidebarProvider({
    user,
    topContent,
    sidebarContent,
    defaultOpen = false,
}: RightSidebarProviderProps) {
    const tour = useTour();

    const [isOpen, setIsOpen] = useState(defaultOpen);
    const [type, setType] = useState<RightSidebarType>("graph");

    const toggle = useCallback(
        (sidebarType: RightSidebarType) => {
            if (isOpen) {
                if (sidebarType === type) {
                    setIsOpen(false);
                } else {
                    setType(sidebarType);
                }
            } else {
                setType(sidebarType);
                setIsOpen(true);
            }
        },
        [isOpen, type],
    );

    const close = useCallback(() => {
        setIsOpen(false);
    }, []);

    const value = { isOpen, toggle, close };

    return (
        <RightSidebarContext.Provider value={value}>
            {tour.isVisible ? (
                <>
                    {topContent}
                    {sidebarContent}
                </>
            ) : (
                <div className="flex h-full w-full flex-col overflow-hidden">
                    {topContent}

                    <div
                        className="grid flex-1 grid-cols-[1fr_600px] overflow-hidden"
                        style={{
                            width: isOpen ? "100%" : "calc(100% + 600px)",
                            transition: "width 300ms ease",
                        }}
                    >
                        <div className="flex w-full min-w-0 flex-1 flex-col overflow-hidden">
                            {sidebarContent}
                        </div>

                        <div className="bg-background w-full shrink-0 overflow-auto border-l transition-all duration-300 ease-in-out">
                            {type === "graph" && <GraphSidebar />}
                        </div>
                    </div>
                </div>
            )}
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
