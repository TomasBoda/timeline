import { Separator } from "@/components/ui/separator";
import {
    Heading1,
    Heading2,
    Highlighted,
    Paragraph,
    Spacing,
    Video,
} from "../docs.components";

export const BarChartsScreen = () => {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Bar Charts</Heading1>

            <Spacing />

            <Paragraph>Explore how to create bar charts in Timeline.</Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Create a Bar Chart</Heading2>

            <Spacing />

            <Paragraph>
                To create a bar chart, define an array of bars using the{" "}
                <Highlighted code="COLUMN" /> function and combine them using
                the <Highlighted code="OVERLAY" /> function.
            </Paragraph>

            <Spacing />

            <Video src="/docs/visualisation-bar-chart-01.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Style the Bar Chart</Heading2>

            <Spacing />

            <Paragraph>
                You can change the color of the bars using the{" "}
                <Highlighted code="FILLCOLOR" /> function or adjust their
                padding using the <Highlighted code="PADDING" /> function.
            </Paragraph>

            <Spacing />

            <Video src="/docs/visualisation-bar-chart-02.mp4" />
        </div>
    );
};
