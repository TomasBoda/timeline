"use client";

import { List } from "@/components/list.component";
import { Badge } from "@/components/ui/badge";
import { DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
} from "@/components/ui/sidebar";
import {
    FunctionInfo,
    FUNCTIONS_INFO_LIST,
} from "@/core/spreadsheet-engine/functions";
import { Utils } from "@/utils/utils";
import { useMemo, useState } from "react";

export const FunctionsDialog = () => {
    const [query, setQuery] = useState("");
    const [selectedFunction, setSelectedFunction] = useState<FunctionInfo>(
        FUNCTIONS_INFO_LIST[0],
    );

    const filteredFunctions = useMemo(() => {
        return FUNCTIONS_INFO_LIST.filter(
            (item) =>
                item.name.toLowerCase().includes(query.toLowerCase()) ||
                item.category.toLowerCase().includes(query.toLowerCase()),
        );
    }, [query]);

    return (
        <DialogContent className="overflow-hidden p-0 md:max-h-[500px] md:max-w-[700px] lg:max-w-[800px]">
            <DialogTitle className="sr-only">Functions</DialogTitle>

            <SidebarProvider className="items-start">
                <Sidebar
                    collapsible="none"
                    className="hidden w-[400px] border-r md:flex"
                >
                    <SidebarContent className="gap-0">
                        <SidebarGroup>
                            <SidebarGroupLabel className="text-primary text-md font-medium">
                                Functions
                            </SidebarGroupLabel>

                            <Input
                                placeholder="Search functions"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                className="my-2 w-full bg-white"
                            />

                            <SidebarGroupContent>
                                <ScrollArea className="h-[400px]">
                                    <SidebarMenu className="gap-0">
                                        <List
                                            items={filteredFunctions}
                                            render={(item) => (
                                                <SidebarMenuItem
                                                    key={item.name}
                                                    onClick={() =>
                                                        setSelectedFunction(
                                                            item,
                                                        )
                                                    }
                                                >
                                                    <SidebarMenuButton
                                                        asChild
                                                        className="py-4.5"
                                                    >
                                                        <div className="flex cursor-default flex-row items-center justify-between">
                                                            <span className="font-medium">
                                                                {item.name}
                                                            </span>
                                                            <Badge
                                                                variant="outline"
                                                                className="font-normal"
                                                            >
                                                                {item.category}
                                                            </Badge>
                                                        </div>
                                                    </SidebarMenuButton>
                                                </SidebarMenuItem>
                                            )}
                                        />
                                    </SidebarMenu>
                                </ScrollArea>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>
                </Sidebar>

                <div className="h-full w-full px-6 py-5">
                    <h3 className="text-lg font-medium">
                        {selectedFunction.name}
                    </h3>

                    <p className="text-muted-foreground mt-1 text-sm">
                        {selectedFunction.description}
                    </p>

                    <div
                        className="bg-muted mt-3 w-full rounded-sm border p-2 font-mono text-sm font-medium"
                        dangerouslySetInnerHTML={{
                            __html: Utils.highlight(selectedFunction.example),
                        }}
                    />
                </div>
            </SidebarProvider>
        </DialogContent>
    );
};
