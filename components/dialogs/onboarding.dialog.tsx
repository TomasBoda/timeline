"use client";

import { Model } from "@/api/model";
import { ButtonGroup } from "@/components/ui/button-group";
import {
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { getClientSupabase } from "@/utils/supabase/client";
import { Utils } from "@/utils/utils";
import { ArrowLeft, ArrowRight, ChartNoAxesGantt, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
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

const StepLogo = () => {
    return (
        <ChartNoAxesGantt
            className="text-primary mr-1 ml-1 size-7"
            strokeWidth={2}
            color="var(--selection-border)"
            fill="var(--selection-bg)"
        />
    );
};

const Step1 = () => {
    return (
        <div className="flex h-full w-full flex-col items-start">
            <StepLogo />

            <h2 className="text-3xl font-medium">Welcome to Timeline</h2>

            <p className="text-primary mt-4 text-lg">
                A new way to build dynamic, time-aware models and simulations
                using the popular spreadsheet paradigm.
                <br />
                <br />
                In this walkthrough, you&apos;ll explore how to:
            </p>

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
        </div>
    );
};

const Step2 = () => {
    return (
        <div className="flex h-full w-full flex-col items-start">
            <StepLogo />

            <h2 className="text-3xl font-medium">Reference previous values</h2>

            <p className="text-primary mt-4 text-lg">
                In Timeline, you can reference a <u>previous value</u> of a cell
                using the following negative-index-based syntax:
            </p>

            <CodeBlock code="= B2[-1]" className="mt-3" />

            <p className="text-primary mt-4 text-lg">
                You can go further into history by using any expression as the
                index, for instance:
            </p>

            <CodeBlock code="= B2[-MAX(A1:A5)]" className="mt-3" />
        </div>
    );
};

const Step3 = () => {
    return (
        <div className="flex h-full w-full flex-col items-start">
            <StepLogo />

            <h2 className="text-3xl font-medium">Self-references</h2>

            <p className="text-primary mt-4 text-lg">
                If a cell references its own previous value, it must specify its{" "}
                <u>initial value</u> at time step 0. To do this, we use a
                dual-assignment syntax:
            </p>

            <CodeBlock code="= 1 => B2[-1] + 1" className="mt-3" />

            <p className="text-primary mt-4 text-lg">
                The first formula specifies the cell&apos;s value at the first
                time step, whereas the second formula specifies the cell&apos;s
                value at all subsequent steps.
            </p>
        </div>
    );
};

const Step4 = () => {
    return (
        <div className="flex h-full w-full flex-col items-start">
            <StepLogo />

            <h2 className="text-3xl font-medium">Time-aware ranges</h2>

            <p className="text-primary mt-4 text-lg">
                Using the negative-index-based syntax, we can retrieve a{" "}
                <b>range of previous values</b> of a cell.
            </p>

            <CodeBlock code="= B2[-5:-10]" className="mt-3" />

            <p className="text-primary mt-4 text-lg">
                This retrieves an array of six historical values of cell{" "}
                <Highlighted code="B2" />, starting from the fifth step
                backwards to the tenth step backwards. This construct is
                equivalent to a conventional cell range, for instance{" "}
                <Highlighted code="B2:B8" />.
            </p>
        </div>
    );
};

const Step5 = () => {
    return (
        <div className="flex h-full w-full flex-col items-start">
            <StepLogo />

            <h2 className="text-3xl font-medium">Time-aware cell ranges</h2>

            <p className="text-primary mt-4 text-lg">
                We can also retrieve historical values of a cell range using the
                same syntax.
            </p>

            <CodeBlock code="= B2:B5[-5]" className="mt-3" />

            <p className="text-primary mt-4 text-lg">
                This retrieves an array of six historical values of cells in the
                range <Highlighted code="B2:B5" />.
            </p>
        </div>
    );
};

const Step6 = () => {
    return (
        <div className="flex h-full w-full flex-col items-start">
            <StepLogo />

            <h2 className="text-3xl font-medium">Three-dimensional ranges</h2>

            <p className="text-primary mt-4 text-lg">
                We can combine time ranges with cell ranges to retrieve a{" "}
                <u>three-dimensional range</u> of cell values.
            </p>

            <CodeBlock code="= B2:B5[-5:-10]" className="mt-3" />

            <p className="text-primary mt-4 text-lg">
                This retrieves an array of 36 (6 cells x 6 time steps) previous
                values of the cells in the range <Highlighted code="B2:B5" />,
                starting from the fifth step backwards to the tenth step
                backwards.
            </p>
        </div>
    );
};

const Step7 = () => {
    return (
        <div className="flex h-full w-full flex-col items-start">
            <StepLogo />

            <h2 className="text-3xl font-medium">Using ranges in functions</h2>

            <p className="text-primary mt-4 text-lg">
                In Timeline, time ranges are equivalent to cell ranges. All
                functions that accept cell ranges as arguments can also accept
                time ranges and three-dimensional ranges.
            </p>

            <CodeBlock code="= MAX(B2:B5[-5:-10])" className="mt-3" />
        </div>
    );
};

const Step8 = () => {
    return (
        <div className="flex h-full w-full flex-col items-start">
            <StepLogo />

            <h2 className="text-3xl font-medium">Running the simulation</h2>

            <p className="text-primary mt-4 text-lg">
                In the upper toolbar, you can <b>step through</b> individual
                time steps and see the cell values evolve over time.
                <br />
                <br />
                You can also use the <b>play/pause/stop buttons</b> to
                automatically play the simulation at a given speed.
            </p>
        </div>
    );
};

const Step9 = () => {
    return (
        <div className="flex h-full w-full flex-col items-start">
            <StepLogo />

            <h2 className="text-3xl font-medium">Visualise your data</h2>

            <p className="text-primary mt-4 text-lg">
                Timeline introduces a set of graph functions that you can use to
                compose dynamic graphs from your data.
            </p>

            <CodeBlock
                code={"= GRAPH(LINE(POINT(1,A2),POINT(2,A3)))"}
                className="mt-3"
            />

            <p className="text-primary mt-4 text-lg">
                This creates a line graph from the given set of points that you
                can render directly in your spreadsheet.
            </p>
        </div>
    );
};

const Step10 = () => {
    return (
        <div className="flex h-full w-full flex-col items-start">
            <StepLogo />

            <h2 className="text-3xl font-medium">You&apos;re all set!</h2>

            <p className="text-primary mt-4 text-lg">
                That&apos;s it!. In case of any questions, feel free to refer to
                the documentation page.
                <br />
                <br />
                <u>Happy modeling!</u>
            </p>
        </div>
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

export const OnboardingDialog = ({ user, onClose }: OnboardingDialogProps) => {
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

        const supabase = getClientSupabase();

        const request = await supabase
            .from("users")
            .update({
                onboarded: true,
            })
            .eq("id", user.id);

        if (request.error) {
            setLoading(false);

            toast.error("Error finishing onboarding", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        onClose?.();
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
