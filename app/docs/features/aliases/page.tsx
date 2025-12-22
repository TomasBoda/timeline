import { Separator } from "@/components/ui/separator";
import { Heading1, Heading2, Paragraph, Spacing, Video } from "../../layout";

export default function Page() {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Aliases</Heading1>

            <Spacing />

            <Paragraph>
                Aliases are a way to refer to a cell by a custom specified name.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Creating an Alias</Heading2>

            <Spacing />

            <Paragraph>
                To create an alias, select a cell and follow the instructions in
                the aliases dialog.
            </Paragraph>

            <Spacing />

            <Video src="/docs/aliases-01.mp4" />

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Referecing Previous Alias Values</Heading2>

            <Spacing />

            <Paragraph>
                Aliases behave as regular spreadsheet cells, so they can be
                referenced in formulas just like any other cell. Therefore, we
                can retrieve a time-aware alias or a time-aware alias range the
                same way as with traditional cells.
            </Paragraph>

            <Spacing />

            <Video src="/docs/aliases-02.mp4" />
        </div>
    );
}
