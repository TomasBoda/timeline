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
            <Heading1>Time-aware Ranges</Heading1>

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

            <Heading2>Time-aware Range</Heading2>

            <Spacing />

            <Paragraph>
                A time-aware range is a range of previous values of a cell. We
                can retrieve a time-aware range of a cell by using a similar
                syntax as for time-aware cells, however, we specify two indexes
                of the time-aware range.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= B2[-5:-10]" />

            <Spacing />

            <Paragraph>
                In this example, we retrieve five previous values of{" "}
                <Highlighted code="B2" />, starting from the fifth step
                backwards to the tenth step backwards.
            </Paragraph>

            <Spacing />

            <Spacing />

            <Paragraph>
                We can also retrieve previous values starting from the current
                step backwards. To do this, we omit the starting index.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= B2[:-5]" />

            <Spacing />

            <Paragraph>
                In this second example, we retrieve the values of cell{" "}
                <Highlighted code="B2" /> from the current step to the fifth
                step backwards.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Usage of Time-aware Ranges</Heading2>

            <Spacing />

            <Paragraph>
                Time-aware ranges are a generalisation of cell ranges in
                traditional spreadsheets. Therefore, they can be used
                interchangeably in all functions that accept cell ranges as
                arguments.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= AVERAGE(B2[:-10])" />

            <Spacing />

            <Paragraph>
                In this example, we calculate the average of the previous ten
                values of <Highlighted code="B2" />.
            </Paragraph>

            <Spacing />

            <Paragraph>
                This usage is the same as if we used a traditional cell range in
                the function.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= AVERAGE(B2:B10)" />
        </div>
    );
}
