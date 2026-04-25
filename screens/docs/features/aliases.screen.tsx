import { Separator } from "@/components/ui/separator";
import {
    Heading1,
    Heading2,
    Paragraph,
    Spacing,
    Video,
} from "../docs.components";

export const AliasesScreen = () => {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Aliases</Heading1>

            <Spacing />

            <Paragraph>
                Aliases are a way to refer to a cell using a custom specified
                global identifier.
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

            <Video src="/docs/features-aliases-01.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Managing Aliases</Heading2>

            <Spacing />

            <Paragraph>
                You can manage (create, delete) your aliases in the aliases
                dialog.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-aliases-02.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Referecing Previous Alias Values</Heading2>

            <Spacing />

            <Paragraph>
                Aliases behave as regular spreadsheet cells, so they can be
                referenced in formulas just like any other cell. Therefore, we
                can retrieve a previous value of an alias using the
                negative-index-based syntax.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-aliases-03.mp4" />
        </div>
    );
};
