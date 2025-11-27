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
            <Heading1>Built-in Time</Heading1>

            <Spacing />

            <Paragraph>
                The core innovation of TimeSheets is the integration of built-in
                discrete time as the third dimension of the spreadsheet. The
                user can step through individual time steps and observe the
                spreadsheet cell values change over time.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Dual-assignment Syntax</Heading2>

            <Spacing />

            <Paragraph>
                In TimeSheets, a cell can reference its own previous value based
                on which it calculates its new value. However, a time-aware cell
                needs an initial value to start with. For this purpose, we
                introduce the dual-assignment syntax that allows cells to have
                up to two formulas.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= 0 => 5" />

            <Spacing />

            <Paragraph>
                The first formula specifies the cell&apos;s value at the first
                time step, whereas the second formula specifies the cell&apos;s
                value at all subsequent steps. If only one formula is provided,
                it is treated as the primary formula.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Time-aware Cell</Heading2>

            <Spacing />

            <Paragraph>
                To create a time-aware cell - a cell that references its own
                previous value - we use brackets that specify the number of
                steps to go back into history.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= 1 => A1[-1] + 1" />

            <Spacing />

            <Paragraph>
                In this example, <Highlighted code="A1" /> is initially set to{" "}
                <Highlighted code="1" /> and in all subsequent steps, it
                increments its previous value by <Highlighted code="1" />,
                resulting in a simple counter.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Time-aware Range</Heading2>

            <Spacing />

            <Paragraph>
                Using the same syntax, we can retrieve a range of previous
                values of a cell.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= B2[:-5]" />

            <Spacing />

            <Paragraph>
                In this example, we retrieve the last five values of cell{" "}
                <Highlighted code="B2" />.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= B2[-2:-5]" />

            <Spacing />

            <Paragraph>
                In this second example, we retrieve the values of cell{" "}
                <Highlighted code="B2" /> from the second to the fifth step.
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
                cells on the spreadsheet. TimeSheets builds upon this idea by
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
        </div>
    );
}
