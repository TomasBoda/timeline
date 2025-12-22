import { Heading1, Paragraph, Spacing } from "../../layout";

export default function Page() {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Graphs</Heading1>

            <Spacing />

            <Paragraph>
                You can embed a custom graph into your spreadsheet.
            </Paragraph>
        </div>
    );
}
