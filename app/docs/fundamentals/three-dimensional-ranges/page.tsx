import { Heading1, Paragraph, Spacing } from "../../layout";

export default function Page() {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Three-dimensional Ranges</Heading1>

            <Spacing />

            <Paragraph>
                Welcome to the TimeSheets docs. Here you can find all the
                information you need to get started with TimeSheets.
            </Paragraph>
        </div>
    );
}
