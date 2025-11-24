import { Separator } from "@/components/ui/separator";
import { Heading1, Heading2, Paragraph, Spacing } from "./layout";

export default function DocsPage() {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>TimeSheets</Heading1>

            <Spacing />

            <Paragraph>
                Welcome to the TimeSheets documentation. Here you can find all
                the information you need to get started with TimeSheets.
            </Paragraph>

            <Spacing />
            <Spacing />

            <Separator />

            <Spacing />
            <Spacing />

            <Heading2>What is TimeSheets?</Heading2>

            <Spacing />

            <Paragraph>
                TimeSheets is a next-gen spreadsheet interface that introduces
                built-in discrete time as the third dimension of the
                spreadsheet. This simple extension allows you to build complex
                multi-dimensional, time-aware models and simulations evolving
                over time.
            </Paragraph>

            <Spacing />
            <Spacing />

            <Paragraph>
                TimeSheets introduces new language constructs to directly
                integrate the built-in time into the spreadsheet paradigm. These
                include time-aware cells, cell ranges, generalisation of ranges
                to time ranges, key functions and so on.
            </Paragraph>
        </div>
    );
}
