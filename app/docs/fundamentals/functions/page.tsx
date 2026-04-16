import { Separator } from "@/components/ui/separator";
import { FUNCTIONS_INFO_LIST } from "@/core/spreadsheet-engine/functions";
import React, { useMemo } from "react";
import {
    CodeBlock,
    Heading1,
    Heading2,
    Heading3,
    Paragraph,
    Spacing,
} from "../../layout";

export default function Page() {
    const groupedFunctionList = useMemo(() => {
        const categories = Array.from(
            new Set(
                FUNCTIONS_INFO_LIST.map(
                    (functionInfo) => functionInfo.category,
                ),
            ),
        );

        return categories.map((category) => {
            return {
                category,
                functions: FUNCTIONS_INFO_LIST.filter(
                    (functionInfo) => functionInfo.category === category,
                ),
            };
        });
    }, []);

    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Supported Functions</Heading1>

            <Spacing />

            <Paragraph>
                Browse through the list of built-in supported functions.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            {groupedFunctionList.map((group, index) => (
                <React.Fragment key={group.category}>
                    <Heading2>{group.category} Functions</Heading2>

                    <Spacing />
                    <Spacing />

                    {group.functions.map((func) => (
                        <React.Fragment key={func.name}>
                            <Heading3>{func.name}</Heading3>

                            <Paragraph>{func.description}</Paragraph>

                            <Spacing />

                            <CodeBlock code={func.example} />

                            <Spacing />
                            <Spacing />
                        </React.Fragment>
                    ))}

                    {index < groupedFunctionList.length - 1 && (
                        <>
                            <Spacing />
                            <Separator />
                            <Spacing />
                            <Spacing />
                        </>
                    )}
                </React.Fragment>
            ))}
        </div>
    );
}
