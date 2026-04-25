import { Separator } from "@/components/ui/separator";
import {
    Heading1,
    Heading2,
    Paragraph,
    Spacing,
    Video,
} from "../docs.components";

export const ProjectsScreen = () => {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Projects</Heading1>

            <Spacing />

            <Paragraph>
                You can create, duplicate and delete your projects.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Open Existing Project</Heading2>

            <Spacing />

            <Paragraph>
                To open an existing project, select your project from the{" "}
                <b>Projects</b> menu.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-projects-01.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Create a New Project</Heading2>

            <Spacing />

            <Paragraph>
                To create a project, click on the <b>Save</b> button in the{" "}
                <b>File</b> menu.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-projects-02.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Duplicate a Project</Heading2>

            <Spacing />

            <Paragraph>
                You can duplicate an existing project by clicking on the{" "}
                <b>Duplicate</b> button in the <b>Project</b> menu.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-projects-03.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Delete a Project</Heading2>

            <Spacing />

            <Paragraph>
                To delete an existing project, click on the <b>Delete</b> button
                in the <b>Project</b> menu.
            </Paragraph>

            <Spacing />

            <Video src="/docs/features-projects-04.mp4" />
        </div>
    );
};
