import { Separator } from "@/components/ui/separator";
import {
    CodeBlock,
    Heading1,
    Heading2,
    Highlighted,
    Paragraph,
    Spacing,
} from "../../layout";

export default function Page() {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Three-dimensional Ranges</Heading1>

            <Spacing />

            <Paragraph>
                Welcome to the Timeline docs. Here you can find all the
                information you need to get started with Timeline.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Three-dimensional Range</Heading2>

            <Spacing />

            <Paragraph>
                Traditional spreadsheets offer the ability to select a range of
                cells on the spreadsheet. Timeline builds upon this idea by
                allowing the user to select a range of previous values. What if
                we combine these two ranges into a three-dimensional object in
                time and space?
            </Paragraph>

            <Spacing />

            <Paragraph>
                To select a cell range, we use the following syntax:
            </Paragraph>

            <Spacing />

            <CodeBlock code="= B2:C5" />

            <Spacing />

            <Paragraph>
                To select a time range, we use the following syntax:
            </Paragraph>

            <Spacing />

            <CodeBlock code="= B2:C5[-5]" />

            <Spacing />

            <Paragraph>
                To select a three-dimensional range, we use the following
                syntax:
            </Paragraph>

            <Spacing />

            <CodeBlock code="= B2:C5[-5:-10]" />

            <Spacing />

            <Paragraph>
                This construct retrieves a cell range of{" "}
                <Highlighted code="B2:C5" /> in five different time steps,
                resulting in a three-dimensional range.
            </Paragraph>

            <Spacing />

            <Paragraph>
                It is important to note that a cell range, a time-aware range
                and a three-dimensional range all return the same type of
                construct, which is an array of cells and their values in the
                specified range. Therefore, their usage is interchangeable in
                all functions that accept cell ranges as arguments.
            </Paragraph>
        </div>
    );
}
