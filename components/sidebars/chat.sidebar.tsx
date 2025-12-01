"use client";

import { useRightSidebar } from "@/hooks/useRightSidebar";
import { cn } from "@/lib/utils";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { X } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { Textarea } from "../ui/textarea";

export const ChatSidebar = () => {
    const rightSidebar = useRightSidebar();

    const [prompt, setPrompt] = useState("");
    const [messages, setMessages] = useState<
        { role: "User" | "Agent"; content: string }[]
    >([]);
    const [loading, setLoading] = useState(false);

    const onSubmit = async () => {
        if (loading) return;

        setMessages((prev) => [...prev, { role: "User", content: prompt }]);
        setPrompt("");

        const openaiPrompt = `
            You are an assistant that helps with updating a spreadsheet.

            The spreadsheet is called TIMELINE and is a special type of spreadsheets that has built-in time as the third dimension.
            Cell can now self-reference its own previous value and the user can step through time steps and see the cell values change over time.

            To reference the previous value of B2, we use B2[-1]. To reference the previous 5 values of B2, we use B2[-5]. The index can also be dynamic, e.g. B2[5 + 10 - RANDBETWEEN(2, 5)].
            To reference a range of historical values, we use B2[-2:-10]. If we omit the first index, we go from current step, e.g. B2[:-10].
            To reference a cell range from a previous time step, we use A2:A5[-8].
            To reference a three-dimensional range, we use A2:A5[-8:-10].

            If a cell want to self-reference its own previous value, it needs to have a default formula.
            To define a default formula, we can use for B2 e.g. = 1 => B2[-1] + 1.
            When the user steps through time, B2 is initially 1, then 2, then 3, etc.

            You are provided the user's prompt and your task is to update the spreadsheet cells based on the prompt.

            This is the user's prompt:
            "${prompt}"

            This is the current state of the spreadsheet:
            ${JSON.stringify(SpreadsheetData.getData())}

            This is the chat's history:
            ${JSON.stringify(messages)}

            RETURN JSON OBJECT OF THE FOLLOWING FORMAT:
            {
                "answer": string; // the summary of your changes
                "data": Record<CellId, { formula: string; }>; // the updated spreadsheet data
            }
        `;

        setLoading(true);

        const request = await fetch("/api/prompt", {
            method: "POST",
            body: JSON.stringify({ prompt: openaiPrompt }),
        });

        const response = await request.json();

        const { answer, data } = JSON.parse(response?.response ?? {});

        SpreadsheetData.setData(data ?? {});

        setMessages((prev) => [
            ...prev,
            {
                role: "Agent",
                content: answer,
            },
        ]);
        setLoading(false);
    };

    return (
        <div className="flex h-full w-full flex-col items-start p-5">
            <h2 className="flex w-full flex-row items-center gap-2 text-xl font-semibold">
                Chat
                <div className="flex-1" />
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={rightSidebar.close}
                >
                    <X size={20} />
                </Button>
            </h2>

            <p className="text-muted-foreground mt-1 mb-3 text-sm font-normal">
                What would you like to do?
            </p>

            <div className="bg-sidebar w-full flex-1 overflow-y-auto rounded-md border p-3">
                <div className="flex w-full flex-col justify-end gap-3">
                    {messages.map((message, index) => (
                        <div
                            className={cn(
                                "w-[70%] rounded-md p-3",
                                message.role === "User"
                                    ? "bg-primary self-end"
                                    : "bg-secondary self-start border",
                            )}
                            key={index}
                        >
                            <p
                                className={cn(
                                    "mb-1 text-sm font-bold",
                                    message.role === "User"
                                        ? "text-primary-foreground"
                                        : "text-secondary-foreground",
                                )}
                            >
                                {message.role}
                            </p>
                            <p
                                className={cn(
                                    "text-sm",
                                    message.role === "User"
                                        ? "text-primary-foreground/80"
                                        : "text-secondary-foreground/65",
                                )}
                            >
                                {message.content}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-3 flex w-full flex-col gap-3">
                <Textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Type your message here..."
                    className="h-[100px] bg-white"
                />

                <Button
                    variant="default"
                    onClick={onSubmit}
                    disabled={loading}
                    className="rounded-full"
                >
                    {loading ? <Spinner /> : "Send message"}
                </Button>
            </div>
        </div>
    );
};
