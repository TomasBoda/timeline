"use client";

import { Api } from "@/api/api";
import { Model } from "@/api/model";
import { ButtonGroup } from "@/components/ui/button-group";
import {
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import { MessageType, useMessage } from "@/hooks/useMessage";
import { cn } from "@/utils/utils";
import { Utils } from "@/utils/utils";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ReactNode, useState } from "react";
import { Logo } from "../logo.component";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";

interface HighlightedProps {
    className?: string;
    code: string;
}

export const Highlighted = ({ className, code }: HighlightedProps) => {
    return (
        <span
            className={cn("font-mono font-medium", className)}
            dangerouslySetInnerHTML={{ __html: Utils.highlight(code) }}
        />
    );
};

interface CodeBlockProps {
    className?: string;
    code: string;
}

export const CodeBlock = ({ className, code }: CodeBlockProps) => {
    return (
        <pre
            className={cn(
                "bg-sidebar w-full rounded-md border px-3 py-2",
                className,
            )}
        >
            <code
                className={cn("font-mono text-sm font-medium", className)}
                dangerouslySetInnerHTML={{ __html: Utils.highlight(code) }}
            />
        </pre>
    );
};

interface ContainerProps {
    children?: ReactNode;
    className?: string;
}

const Container = ({ children, className }: ContainerProps) => {
    return (
        <div
            className={cn("flex h-full w-full flex-col items-start", className)}
        >
            {children}
        </div>
    );
};

interface HeadingProps {
    children?: ReactNode;
    className?: string;
}

const Heading = ({ children, className }: HeadingProps) => {
    return (
        <h2 className={cn("text-3xl font-medium", className)}>{children}</h2>
    );
};

interface ParagraphProps {
    children?: ReactNode;
    className?: string;
}

const Paragraph = ({ children, className }: ParagraphProps) => {
    return (
        <p className={cn("text-primary mt-4 text-lg", className)}>{children}</p>
    );
};

const StepLogo = () => {
    return (
        <div className="mb-5">
            <Logo variant="icon" />
        </div>
    );
};

const Step1 = () => {
    return (
        <Container>
            <StepLogo />

            <Heading>Welcome to Timeline</Heading>

            <Paragraph>
                A new way to build dynamic, time-aware models and simulations
                using the popular spreadsheet paradigm.
                <br />
                <br />
                In this walkthrough, you&apos;ll explore how to:
            </Paragraph>

            <ul className="mt-3 list-inside list-disc marker:text-(--selection-border) [&>li]:ml-1.5 [&>li]:text-lg">
                <li>
                    define and use <u>time-aware cells</u>
                </li>

                <li>
                    work with <u>time-aware ranges</u>
                </li>

                <li>
                    <u>run and debug</u> a simulation
                </li>
            </ul>
        </Container>
    );
};

const Step2 = () => {
    return (
        <Container>
            <StepLogo />

            <Heading>Reference previous values</Heading>

            <Paragraph>
                In Timeline, you can reference a <u>previous value</u> of a cell
                using the following negative-index-based syntax:
            </Paragraph>

            <CodeBlock code="= B2[-1]" className="mt-3" />

            <Paragraph>
                You can go further into history by using any expression as the
                index, for instance:
            </Paragraph>

            <CodeBlock code="= B2[-MAX(A1:A5)]" className="mt-3" />
        </Container>
    );
};

const Step3 = () => {
    return (
        <Container>
            <StepLogo />

            <Heading>Self-references</Heading>

            <Paragraph>
                If a cell references its own previous value, it must specify its{" "}
                <u>initial value</u> at time step 0. To do this, we use a
                dual-assignment syntax:
            </Paragraph>

            <CodeBlock code="= 1 => B2[-1] + 1" className="mt-3" />

            <Paragraph>
                The first formula specifies the cell&apos;s value at the first
                time step, whereas the second formula specifies the cell&apos;s
                value at all subsequent steps.
            </Paragraph>
        </Container>
    );
};

const Step4 = () => {
    return (
        <Container>
            <StepLogo />

            <Heading>Time-aware ranges</Heading>

            <Paragraph>
                Using the negative-index-based syntax, we can retrieve a{" "}
                <b>range of previous values</b> of a cell.
            </Paragraph>

            <CodeBlock code="= B2[-5:-10]" className="mt-3" />

            <Paragraph>
                This retrieves an array of six historical values of cell{" "}
                <Highlighted code="B2" />, starting from the fifth step
                backwards to the tenth step backwards. This construct is
                equivalent to a conventional cell range, for instance{" "}
                <Highlighted code="B2:B8" />.
            </Paragraph>
        </Container>
    );
};

const Step5 = () => {
    return (
        <Container>
            <StepLogo />

            <Heading>Time-aware cell ranges</Heading>

            <Paragraph>
                We can also retrieve historical values of a cell range using the
                same syntax.
            </Paragraph>

            <CodeBlock code="= B2:B5[-5]" className="mt-3" />

            <Paragraph>
                This retrieves an array of six historical values of cells in the
                range <Highlighted code="B2:B5" />.
            </Paragraph>
        </Container>
    );
};

const Step6 = () => {
    return (
        <Container>
            <StepLogo />

            <Heading>Three-dimensional ranges</Heading>

            <Paragraph>
                We can combine time ranges with cell ranges to retrieve a{" "}
                <u>three-dimensional range</u> of cell values.
            </Paragraph>

            <CodeBlock code="= B2:B5[-5:-10]" className="mt-3" />

            <Paragraph>
                This retrieves an array of 36 (6 cells x 6 time steps) previous
                values of the cells in the range <Highlighted code="B2:B5" />,
                starting from the fifth step backwards to the tenth step
                backwards.
            </Paragraph>
        </Container>
    );
};

const Step7 = () => {
    return (
        <Container>
            <StepLogo />

            <Heading>Using ranges in functions</Heading>

            <Paragraph>
                In Timeline, time ranges are equivalent to cell ranges. All
                functions that accept cell ranges as arguments can also accept
                time ranges and three-dimensional ranges.
            </Paragraph>

            <CodeBlock code="= MAX(B2:B5[-5:-10])" className="mt-3" />
        </Container>
    );
};

const Step8 = () => {
    return (
        <Container>
            <StepLogo />

            <Heading>Running the simulation</Heading>

            <Paragraph>
                In the upper toolbar, you can <b>step through</b> individual
                time steps and see the cell values evolve over time.
                <br />
                <br />
                You can also use the <b>play/pause/stop buttons</b> to
                automatically play the simulation at a given speed.
            </Paragraph>
        </Container>
    );
};

const Step9 = () => {
    return (
        <Container>
            <StepLogo />

            <Heading>Visualise your data</Heading>

            <Paragraph>
                Timeline introduces a set of graph functions that you can use to
                compose dynamic graphs from your data.
            </Paragraph>

            <CodeBlock
                code={"= GRAPH(LINE(POINT(1,A2),POINT(2,A3)))"}
                className="mt-3"
            />

            <Paragraph>
                This creates a line graph from the given set of points that you
                can render directly in your spreadsheet.
            </Paragraph>
        </Container>
    );
};

const Step10 = () => {
    return (
        <Container>
            <StepLogo />

            <Heading>You&apos;re all set!</Heading>

            <Paragraph>
                That&apos;s it!. In case of any questions, feel free to refer to
                the documentation page.
                <br />
                <br />
                <u>Happy modeling!</u>
            </Paragraph>
        </Container>
    );
};

const steps = [
    <Step1 key="step-1" />,
    <Step2 key="step-2" />,
    <Step3 key="step-3" />,
    <Step4 key="step-4" />,
    <Step5 key="step-5" />,
    <Step6 key="step-6" />,
    <Step7 key="step-7" />,
    <Step8 key="step-8" />,
    <Step9 key="step-9" />,
    <Step10 key="step-10" />,
];

const images = [
    "/assets/onboarding/onboarding-01.png",
    "/assets/onboarding/onboarding-02.png",
    "/assets/onboarding/onboarding-03.png",
    "/assets/onboarding/onboarding-04.png",
    "/assets/onboarding/onboarding-05.png",
    "/assets/onboarding/onboarding-06.png",
    "/assets/onboarding/onboarding-07.png",
    "/assets/onboarding/onboarding-08.png",
    "/assets/onboarding/onboarding-09.png",
    "/assets/onboarding/onboarding-10.png",
];

interface PreloadImagesProps {
    images: string[];
}

const PreloadImages = ({ images }: PreloadImagesProps) => {
    return (
        <>
            {images.map((image) => (
                <link rel="preload" href={image} as="image" key={image}></link>
            ))}
        </>
    );
};

interface OnboardingDialogProps {
    user: Model.User;
    onClose?: () => void;
}

export const OnboardingDialog = ({ user }: OnboardingDialogProps) => {
    const message = useMessage();

    const [step, setStep] = useState<number>(0);
    const [loading, setLoading] = useState(false);

    const prev = () => {
        setStep((prev) => Math.max(prev - 1, 0));
    };

    const next = () => {
        setStep((prev) => prev + 1);
    };

    const onCloseClick = async () => {
        setLoading(true);

        const response = await Api.User.finishOnboarding({ user });

        if (response.error) {
            setLoading(false);
            message.show(MessageType.Error, response.error);
            return;
        }

        window.location.reload();
    };

    const isPrevButtonDisabled = step === 0;
    const isNextButtonDisabled = step === steps.length - 1;

    return (
        <DialogContent
            showCloseButton={false}
            onInteractOutside={(e) => e.preventDefault()}
            className="h-full min-h-[500px] overflow-hidden p-0 md:max-h-[500px] md:max-w-[1000px]"
        >
            <PreloadImages images={images} />

            <DialogTitle className="sr-only">Onboarding</DialogTitle>

            <DialogDescription className="sr-only">
                Customize your settings here.
            </DialogDescription>

            <div className="grid w-full grid-cols-2">
                <div className="flex h-full w-full flex-col items-start p-6">
                    <div className="flex-1">{steps[step]}</div>

                    <div className="flex w-full flex-row items-end justify-between">
                        <ButtonGroup>
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={prev}
                                disabled={isPrevButtonDisabled}
                            >
                                <ArrowLeft />
                            </Button>

                            <Button
                                size="sm"
                                variant="outline"
                                onClick={next}
                                disabled={isNextButtonDisabled}
                            >
                                <ArrowRight />
                            </Button>
                        </ButtonGroup>

                        {step === steps.length - 1 ? (
                            <Button
                                size="lg"
                                onClick={onCloseClick}
                                disabled={loading}
                                className="rounded-full"
                            >
                                {loading && <Spinner />}
                                Close
                            </Button>
                        ) : (
                            <div className="text-primary/50 text-sm font-medium">
                                {step + 1} / {steps.length}
                            </div>
                        )}
                    </div>
                </div>

                <div className="bg-muted h-full w-full border-l">
                    <div className="h-full w-full p-10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={images[step]}
                            className="rounded-md border"
                            alt={`Onboarding step ${step + 1}`}
                        />
                    </div>
                </div>
            </div>
        </DialogContent>
    );
};
