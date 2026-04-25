import { Separator } from "@/components/ui/separator";
import {
    Heading1,
    Heading2,
    Paragraph,
    Spacing,
    Video,
} from "../docs.components";

export const DatasetsScreen = () => {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Datasets</Heading1>

            <Spacing />

            <Paragraph>
                You can import your own datasets into your spreadsheet and use
                them inside your formulas.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Creating a Dataset</Heading2>

            <Spacing />

            <Paragraph>
                To create a dataset, import a local <b>CSV</b> file into your
                spreadsheet, set its name and key.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-datasets-01.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Managing Datasets</Heading2>

            <Spacing />

            <Paragraph>
                You can manage (create, delete, download) your datasets in the
                datasets dialog.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-datasets-02.mp4" />
        </div>
    );
};
