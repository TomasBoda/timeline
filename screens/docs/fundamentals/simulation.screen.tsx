import { Separator } from "@/components/ui/separator";
import {
    Heading1,
    Heading2,
    Paragraph,
    Spacing,
    Video,
} from "../docs.components";

export const SimulationScreen = () => {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Simulation</Heading1>

            <Spacing />

            <Paragraph>
                In Timeline, you can simulate the evolution of your model over
                time. Therefore the interface provides controls for stepping
                through the simulation or running it automatically.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Stepping through time</Heading2>

            <Spacing />

            <Paragraph>
                You can use the simulation controls to step through individual
                time steps as well as reset the current step.
            </Paragraph>

            <Spacing />

            <Video src="/docs/fundamentals-simulation-01.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Playing the simulation</Heading2>

            <Spacing />

            <Paragraph>
                You can play the simulation automatically at a given speed. You
                can also pause or stop the simulation.
            </Paragraph>

            <Spacing />

            <Video src="/docs/fundamentals-simulation-02.mp4" />

            <Spacing />
            <Spacing />
            <Spacing />

            <Heading2>Changing simulation speed</Heading2>

            <Spacing />

            <Paragraph>
                You can change the speed of the simulation using the speed
                popover. The speed is expressed in milliseconds per single step.
            </Paragraph>

            <Spacing />

            <Video src="/docs/fundamentals-simulation-03.mp4" />
        </div>
    );
};
