import { Separator } from "@/components/ui/separator";
import {
    Heading1,
    Heading2,
    Highlighted,
    Paragraph,
    Spacing,
    Video,
} from "../docs.components";

export const LineChartsScreen = () => {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Line Charts</Heading1>

            <Spacing />

            <Paragraph>
                Explore how to create line charts in Timeline.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Create a Line Chart</Heading2>

            <Spacing />

            <Paragraph>
                To create a line chart, define an array of two-dimensional
                points, combine them into a line and render the line in the
                graph.
            </Paragraph>

            <Spacing />

            <Video src="/docs/visualisation-line-chart-01.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Style the Line Chart</Heading2>

            <Spacing />

            <Paragraph>
                You can change the color of the line by using the{" "}
                <Highlighted code="STROKECOLOR" /> function.
            </Paragraph>

            <Spacing />

            <Video src="/docs/visualisation-line-chart-02.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Combine Multiple Line Charts</Heading2>

            <Spacing />

            <Paragraph>
                You can combine multiple line charts into one using the{" "}
                <Highlighted code="OVERLAY" /> function.
            </Paragraph>

            <Spacing />

            <Video src="/docs/visualisation-line-chart-03.mp4" />
        </div>
    );
};
