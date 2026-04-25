import { Separator } from "@/components/ui/separator";
import {
    Heading1,
    Heading2,
    Paragraph,
    Spacing,
    Video,
} from "../docs.components";

export const GraphsScreen = () => {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Graphs</Heading1>

            <Spacing />

            <Paragraph>
                You can embedd custom graphs into your spreadsheet to visualize
                your data.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Create a Graph</Heading2>

            <Spacing />

            <Paragraph>
                To create a graph, select a range of cells and click on the{" "}
                <b>Graph</b> icon in the toolbar, insert the graph title and
                select the source cell.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-graphs-01.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Update a Graph</Heading2>

            <Spacing />

            <Paragraph>
                To update a graph, right-click on the graph and click on the{" "}
                <b>Edit</b> button.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-graphs-02.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Delete a Graph</Heading2>

            <Spacing />

            <Paragraph>
                To delete a graph, right-click on the graph and click on the{" "}
                <b>Delete</b> button.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-graphs-03.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Global Graph Sidebar</Heading2>

            <Spacing />

            <Paragraph>
                You can also open a global graph sidebar that shows the graph of
                the currently selected cell. You can also pin the graph cell.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-graphs-04.mp4" />
        </div>
    );
};
