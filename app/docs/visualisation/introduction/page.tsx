import { Separator } from "@/components/ui/separator";
import { Heading1, Paragraph, Spacing } from "../../layout";

export default function Page() {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Introduction</Heading1>

            <Spacing />

            <Paragraph>
                Timeline provides language constructs for visualising your
                spreadsheet data.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Paragraph>This page is under construction.</Paragraph>
        </div>
    );
}
