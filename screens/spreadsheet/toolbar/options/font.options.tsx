"use client";

import { Hint } from "@/components/hint.component";
import { List } from "@/components/list.component";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useFont } from "@/hooks/spreadsheet/useFont";
import { Bold, Italic, Underline } from "lucide-react";
import { FONT_SIZES } from "../../spreadsheet.constants";

export const FontOptions = () => {
    const font = useFont();

    return (
        <>
            <Select
                defaultValue={font.fontSize?.toString() ?? ""}
                value={font.fontSize?.toString() ?? ""}
                onValueChange={(value) => font.onFontSizeChange(Number(value))}
            >
                <SelectTrigger
                    size="sm"
                    className="hover:bg-muted w-auto border-none shadow-none transition-colors duration-200"
                >
                    <SelectValue placeholder="Font size">
                        {font.fontSize?.toString() ?? "12"}
                    </SelectValue>
                </SelectTrigger>

                <SelectContent>
                    <List
                        items={FONT_SIZES}
                        render={(fontSize) => (
                            <SelectItem
                                key={fontSize}
                                value={fontSize.toString()}
                            >
                                {fontSize}
                            </SelectItem>
                        )}
                    />
                </SelectContent>
            </Select>

            <Hint label="Bold">
                <Button
                    variant={font.isBold ? "secondary" : "ghost"}
                    size="icon-sm"
                    onClick={font.onBoldClick}
                >
                    <Bold />
                </Button>
            </Hint>

            <Hint label="Italic">
                <Button
                    variant={font.isItalic ? "secondary" : "ghost"}
                    size="icon-sm"
                    onClick={font.onItalicClick}
                >
                    <Italic />
                </Button>
            </Hint>

            <Hint label="Underline">
                <Button
                    variant={font.isUnderline ? "secondary" : "ghost"}
                    size="icon-sm"
                    onClick={font.onUnderlineClick}
                >
                    <Underline />
                </Button>
            </Hint>
        </>
    );
};
