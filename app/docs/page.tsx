import { Separator } from "@/components/ui/separator";
import { Heading1, Heading2, Paragraph, Spacing } from "./layout";

export default function DocsPage() {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Timeline</Heading1>

            <Spacing />

            <Paragraph>
                Welcome to the Timeline documentation. You can find all the
                information you need to get started with using Timeline here.
            </Paragraph>

            <Spacing />
            <Spacing />

            <Separator />

            <Spacing />
            <Spacing />

            <Heading2>What is Timeline?</Heading2>

            <Spacing />

            <Paragraph>
                Timeline is a next-gen spreadsheet interface that introduces
                built-in discrete time as the third dimension of the
                spreadsheet. Cells can hold their history and reference and
                aggregate their previous values. This simple extension allows
                you to build complex multi-dimensional, time-aware models and
                simulations that evolve in time.
            </Paragraph>

            <Spacing />
            <Spacing />

            <Paragraph>
                Timeline introduces new language constructs to directly
                integrate the built-in time into the spreadsheet paradigm. These
                include time-aware cells, cell ranges, generalisation of ranges
                to time ranges, essential set of new, time-aware functions and
                many more.
            </Paragraph>
        </div>
    );
}
