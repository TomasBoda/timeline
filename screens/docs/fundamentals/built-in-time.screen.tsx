import { Separator } from "@/components/ui/separator";
import {
    CodeBlock,
    Heading1,
    Heading2,
    Highlighted,
    Paragraph,
    Spacing,
    Video,
} from "../docs.components";

export const BuiltInTimeScreen = () => {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Built-in Time</Heading1>

            <Spacing />

            <Paragraph>
                The core feature of Timeline is the integration of built-in
                discrete time as the third dimension of the spreadsheet. Cells
                can hold history of their values, reference and aggregate their
                previous values directly within their formulas, and the user can
                step through time and observe how cells evolve in real-time.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Reference Previous Value</Heading2>

            <Spacing />

            <Paragraph>
                To reference a previous value of a cell, Timeline uses a
                negative-index-based syntax.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= A2[-1]" />

            <Spacing />

            <Paragraph>
                You can use any expression as the index to reference any
                previous value of a cell.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= A2[-MAX(B1:B5)]" />

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Dual-assignment Syntax</Heading2>

            <Spacing />

            <Paragraph>
                When a cell is referencing its own previous value, it needs to
                have an initial value to start with. For this purpose, Timeline
                uses a dual-assignment syntax that allows cells to have up to
                two formulas seperated by the <Highlighted code="=>" /> symbol.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= 0 => A2[-1] + 1" />

            <Spacing />

            <Paragraph>
                The first formula specifies the cell&apos;s value at the first
                time step, whereas the second formula specifies the cell&apos;s
                value at all subsequent steps. If only one formula is provided,
                it is used across all time steps.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Time-aware Cell</Heading2>

            <Spacing />

            <Paragraph>
                To create a time-aware cell that references its own previous
                value, we first need to specify its initial value, then
                reference its previous value using which we calculate its new
                value.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= 1 => A1[-1] + 1" />

            <Spacing />

            <Paragraph>
                The above example represents a simple counter, where{" "}
                <Highlighted code="A1" /> is initially set to{" "}
                <Highlighted code="1" /> and in all subsequent steps, it
                increments its previous value by <Highlighted code="1" />. In
                this way, <Highlighted code="A1" /> is calculated to{" "}
                <Highlighted code="1" />, then <Highlighted code="2" />,{" "}
                <Highlighted code="3" /> and so on.
            </Paragraph>

            <Spacing />

            <Video src="/docs/fundamentals-built-in-time-01.mp4" />

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Time-aware Range</Heading2>

            <Spacing />

            <Paragraph>
                Using the same negative-index-based syntax, we can retrieve a
                range of previous values of a cell.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= B2[-3:-9]" />

            <Spacing />

            <Paragraph>
                In this example, we a range of historical values of cell{" "}
                <Highlighted code="B2" />.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= B2[:-5]" />

            <Spacing />

            <Paragraph>
                We can omit the first index to retrieve a range of previous
                values starting from the current step backwards.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Three-dimensional Range</Heading2>

            <Spacing />

            <Paragraph>
                Apart from time-aware ranges, you can also select a
                three-dimensional range in space and time. For this purpose, you
                can use a basic cell range syntax combined with the time
                indexing syntax.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= B2:C5[-5:-10]" />

            <Spacing />

            <Paragraph>
                The above example retrieves a several snapshots of historical
                values of the <Highlighted code="B2:C5" /> cell range.
            </Paragraph>
        </div>
    );
};
