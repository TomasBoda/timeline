import { Separator } from "@/components/ui/separator";
import { Heading1, Heading2, Paragraph, Spacing, Video } from "../../layout";

export default function Page() {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Datasets</Heading1>

            <Spacing />

            <Paragraph>
                Datasets are a way to impore local data into your spreadsheet
                and use its values inside your formulas.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Creating a Dataset</Heading2>

            <Spacing />

            <Paragraph>
                To create a dataset, import a local JSON file into your
                spreadsheet.
            </Paragraph>

            <Spacing />

            <Video src="/docs/datasets-01.mp4" />
        </div>
    );
}
