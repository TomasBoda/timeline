"use client";

import { ClientApi } from "@/api/api.client";
import { Model } from "@/api/model";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import {
    ArrowLeft,
    ArrowRight,
    AtSign,
    CircleQuestionMark,
    Database,
    Footprints,
    Parentheses,
    Play,
    Sigma,
} from "lucide-react";
import { Onborda, OnbordaProvider } from "onborda";
import type {
    CardComponentProps,
    Step,
    Tour as TourType,
} from "onborda/dist/types";
import { ReactNode, useState } from "react";
import { Button } from "./ui/button";
import { ButtonGroup } from "./ui/button-group";
import { Spinner } from "./ui/spinner";

interface CreateStepProps {
    icon: ReactNode;
    title: string;
    content: ReactNode;
    selector: string;
    side?: Step["side"];
}

const createStep = ({
    icon,
    title,
    content,
    selector,
    side = "bottom",
}: CreateStepProps) => {
    return {
        icon,
        title,
        content,
        selector,
        side,
        showControls: true,
        pointerPadding: 5,
    } as const;
};

const steps: TourType[] = [
    {
        tour: "tour",
        steps: [
            createStep({
                icon: (
                    <Footprints
                        className="size-4.5"
                        color="var(--selection-border)"
                    />
                ),
                title: "Control the simulation",
                content: (
                    <>
                        You can use these controls to step forward or back
                        through the simulation time steps as well as reset the
                        current step.
                    </>
                ),
                selector: "#tour-steps",
            }),
            createStep({
                icon: (
                    <Play
                        className="size-4.5"
                        color="var(--selection-border)"
                    />
                ),
                title: "Play the simulation",
                content: (
                    <>
                        You can use these controls to automatically play the
                        simulation, change the simulation speed as well as to
                        pause/stop a running simulation.
                    </>
                ),
                selector: "#tour-play",
            }),
            createStep({
                icon: (
                    <AtSign
                        className="size-4.5"
                        color="var(--selection-border)"
                    />
                ),
                title: "Aliases",
                content: (
                    <>
                        You can create and manage your cell aliases by clicking
                        on this option.
                    </>
                ),
                selector: "#tour-aliases",
            }),
            createStep({
                icon: (
                    <Parentheses
                        className="size-4.5"
                        color="var(--selection-border)"
                    />
                ),
                title: "Lambdas",
                content: (
                    <>
                        You can create and manage your custom lambdas by
                        clicking on this option.
                    </>
                ),
                selector: "#tour-lambdas",
            }),
            createStep({
                icon: (
                    <Database
                        className="size-4.5"
                        color="var(--selection-border)"
                    />
                ),
                title: "Datasets",
                content: (
                    <>
                        You can import and use your local datasets. You can
                        manage your datasets by clicking on this option.
                    </>
                ),
                selector: "#tour-datasets",
            }),
            createStep({
                icon: (
                    <Sigma
                        className="size-4.5"
                        color="var(--selection-border)"
                    />
                ),
                title: "Functions",
                content: (
                    <>
                        Browse through the list of available supported functions
                        that you can use in your formulas.
                    </>
                ),
                selector: "#tour-functions",
                side: "bottom-left",
            }),
            createStep({
                icon: (
                    <CircleQuestionMark
                        className="size-4.5"
                        color="var(--selection-border)"
                    />
                ),
                title: "Help",
                content: (
                    <>
                        If you need to go through the onboarding again, you can
                        click on this option.
                    </>
                ),
                selector: "#tour-help",
                side: "bottom-right",
            }),
        ],
    },
];

interface TourCardProps extends CardComponentProps {
    user: Model.User;
}

export const TourCard = ({
    user,
    step,
    currentStep,
    totalSteps,
    nextStep,
    prevStep,
}: TourCardProps) => {
    const message = useMessage();

    const [loading, setLoading] = useState(false);

    const onFinishClick = async () => {
        if (user.tour) {
            window.location.reload();
            return;
        }

        setLoading(true);

        const response = await ClientApi.User.finishTour({ user });

        if (response.error) {
            setLoading(false);
            message.show(MessageType.Error, response.error);
            return;
        }

        window.location.reload();
    };

    return (
        <div className="flex min-w-[300px] flex-col items-start rounded-md bg-white p-4">
            <h3 className="text-md flex flex-row items-center gap-2 font-medium">
                {step.icon}
                {step.title}
            </h3>

            <p className="text-muted-foreground mt-1 text-sm font-normal">
                {step.content}
            </p>

            {currentStep < totalSteps - 1 ? (
                <ButtonGroup className="mt-5 self-end">
                    <Button size="sm" variant="outline" onClick={prevStep}>
                        <ArrowLeft />
                    </Button>

                    <Button size="sm" variant="outline" onClick={nextStep}>
                        <ArrowRight />
                    </Button>
                </ButtonGroup>
            ) : (
                <Button
                    size="sm"
                    variant="outline"
                    onClick={onFinishClick}
                    className="mt-5 self-end"
                    disabled={loading}
                >
                    {loading && <Spinner />}
                    Finish
                </Button>
            )}
        </div>
    );
};

interface TourProps {
    user?: Model.User;
    children: ReactNode;
}

export const Tour = ({ user, children }: TourProps) => {
    return (
        <OnbordaProvider>
            {user ? (
                <Onborda
                    steps={steps}
                    showOnborda={true}
                    shadowRgb="0,0,0"
                    shadowOpacity="0.5"
                    cardComponent={(props) => (
                        <TourCard {...props} user={user} />
                    )}
                    cardTransition={{ duration: 0.5, type: "spring" }}
                >
                    {children}
                </Onborda>
            ) : (
                <>{children}</>
            )}
        </OnbordaProvider>
    );
};
