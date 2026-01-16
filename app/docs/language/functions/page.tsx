import { Separator } from "@/components/ui/separator";
import { Heading1, Paragraph, Spacing } from "../../layout";

export default function Page() {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Supported Functions</Heading1>

            <Spacing />

            <Paragraph>
                Browse through the list of built-in supported functions.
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
