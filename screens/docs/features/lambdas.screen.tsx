import { Separator } from "@/components/ui/separator";
import {
    Heading1,
    Heading2,
    Paragraph,
    Spacing,
    Video,
} from "../docs.components";

export const LambdasScreen = () => {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Lambdas</Heading1>

            <Spacing />

            <Paragraph>
                Using lambdas, you can create custom reusable functions with
                generic arguments and logic.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Creating a Lambda</Heading2>

            <Spacing />

            <Paragraph>
                To create a lambda, follow the instructions in the dialog to
                define the identifier, arguments and body.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-lambdas-01.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Managing Lambdas</Heading2>

            <Spacing />

            <Paragraph>
                You can manage (create, delete) your lambdas in the lambdas
                dialog.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-lambdas-02.mp4" />
        </div>
    );
};
