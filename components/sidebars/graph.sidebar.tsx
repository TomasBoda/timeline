"use client";

import { useRightSidebar } from "@/hooks/useRightSidebar";
import { X } from "lucide-react";

export const GraphSidebar = () => {
    const rightSidebar = useRightSidebar();

    return (
        <div className="flex h-full w-full flex-col items-start p-5">
            <h2 className="flex w-full flex-row items-center justify-between text-xl font-semibold">
                Sidebar
                <X size={20} onClick={rightSidebar.close} />
            </h2>

            <p className="text-muted-foreground mt-1 text-sm font-normal">
                Visualise your time-aware data in real-time.
            </p>
        </div>
    );
};
