import { Separator } from "@/components/ui/separator";
import {
    CodeBlock,
    Heading1,
    Heading2,
    Highlighted,
    Paragraph,
    Spacing,
} from "../../layout";

export default function Page() {
    return (
        <div className="flex w-full flex-col items-start">
            <Heading1>Time-aware Cells</Heading1>

            <Spacing />

            <Paragraph>
                Time-aware cells are the fundamental building blocks of the
                built-in time in the spreadsheet. Time-aware cell is a cell that
                references its own prior state in order to calculate its new
                value based on its previous values.
            </Paragraph>

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Defining a Time-aware Cell</Heading2>

            <Spacing />

            <Paragraph>
                When a cell wants to reference its prior values, it needs to
                have the default formula specified, which is calculated at the
                first step of the simulation. Therefore in all subsequent steps
                it can safely reference its prior value, since it is already
                calculated. To define a simple time-aware cell representing a
                counter initialised to <Highlighted code="1" /> and incremented
                by <Highlighted code="1" /> in each next step, we can do te
                following:
            </Paragraph>

            <Spacing />

            <CodeBlock code="= 1 => A1[-1] + 1" />

            <Spacing />
            <Spacing />
            <Separator />
            <Spacing />
            <Spacing />

            <Heading2>Types of Cells</Heading2>

            <Spacing />

            <Paragraph>
                There are three types of cells in Timeline - <b>stateful</b>,{" "}
                <b>stateless</b> and <b>constant</b> cells. This type defines
                how a cell is treated in terms of its calculation and storage of
                previous values.
            </Paragraph>

            <Spacing />

            <Paragraph>
                <b>Stateful</b> cells are cells that require their full history
                being stored during the course of the simulation. They are
                typically time-aware cells that reference their own prior state
                or that utilise functions returning non-consistent results, such
                as <Highlighted code="RAND" />,{" "}
                <Highlighted code="RANDBETWEEN" /> or{" "}
                <Highlighted code="NORM" />. An example of a stateful cell might
                be:
            </Paragraph>

            <Spacing />

            <CodeBlock code="= 1 => A1[-1] + 1" />

            <Spacing />

            <Paragraph>
                Another example is a non-time-aware cell holding a random value
                in each time step:
            </Paragraph>

            <Spacing />

            <CodeBlock code="= RANDBETWEEN(2, 5)" />

            <Spacing />

            <Paragraph>
                <b>Stateless</b> cells are cells that are not dependent on prior
                states and can be recalculated in each time step independently.
                These cells do not require storing their previous state as they
                are freshly calculated in each requested time step. An example
                of a stateless cell might be:
            </Paragraph>

            <Spacing />

            <CodeBlock code="= B3 + B5 * 2" />

            <Spacing />

            <Paragraph>
                This cell holds a consistent expression in terms of its
                dependencies and returns the same result for the same values of{" "}
                <Highlighted code="B3" /> and <Highlighted code="B5" />.
            </Paragraph>

            <Spacing />

            <Paragraph>
                <b>Constant</b> cells are a special type of stateless cells that
                are calculated only once during the runtime of the simulation.
                These typiccally hold a constant expression that doesn&apos;t
                change, no matter the state of other cells. An example of a
                constant cell might be:
            </Paragraph>

            <Spacing />

            <CodeBlock code="= 5 * 2 + 3" />

            <Spacing />

            <Paragraph>
                This cell holds the value <Highlighted code="13" /> during the
                course of the simulation, therefore needs to be calculated only
                in the first step of the simulation.
            </Paragraph>

            <Spacing />

            <CodeBlock code="= 0 => 1" />

            <Spacing />

            <Paragraph>
                In case the constant cell contains both the default and the
                primary formula, it is calculated twice and holds both the
                result of the default formula and the result of the primary
                formula.
            </Paragraph>
        </div>
    );
}
