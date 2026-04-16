import { LANGUAGE_GRAMMAR } from "@/core/spreadsheet-engine/language";
import "@/styles/syntax-highlighting.css";
import { clsx, type ClassValue } from "clsx";
import Prism from "prismjs";
import { twMerge } from "tailwind-merge";

Prism.languages.spreadsheet = LANGUAGE_GRAMMAR;

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export namespace Utils {
    /**
     * Applies syntax highlighting to a formula and returns highlighted HTML
     * @param formula formula to highlight
     * @returns highlighted HTML
     */
    export const highlight = (formula: string) => {
        const highlighted = Prism.highlight(
            formula,
            Prism.languages.spreadsheet,
            "spreadsheet",
        );

        return highlighted;
    };

    /**
     * Returns a formatted string that represents the time ago from the given date
     * @param date date to format
     * @returns formatted string
     */
    export const getFormattedTimeAgo = (date: Date) => {
        const now = new Date();
        const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        const units: { name: Intl.RelativeTimeFormatUnit; seconds: number }[] =
            [
                { name: "year", seconds: 31536000 },
                { name: "month", seconds: 2592000 },
                { name: "week", seconds: 604800 },
                { name: "day", seconds: 86400 },
                { name: "hour", seconds: 3600 },
                { name: "minute", seconds: 60 },
            ];

        for (const unit of units) {
            if (seconds >= unit.seconds) {
                const value = Math.floor(seconds / unit.seconds);
                return new Intl.RelativeTimeFormat("en", {
                    numeric: "auto",
                }).format(-value, unit.name);
            }
        }

        return "just now";
    };
}
