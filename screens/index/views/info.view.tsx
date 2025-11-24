import { EnterAnimation } from "@/components/animations/enter.animation";
import { Box, ChartLine, Layers2, Sigma } from "lucide-react";

export const InfoView = () => {
    return (
        <div className="w-screen border-t bg-white p-20">
            <div className="flex w-full flex-col items-center">
                <h3 className="text-center text-5xl leading-[130%] font-medium">
                    A next-gen spreadsheet that allows you
                    <br />
                    to build{" "}
                    <span className="relative border-[1.5px] border-(--selection-border) bg-(--selection-bg) px-3 pt-0 pb-1">
                        time-aware, multi-dimensional
                        <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                    </span>
                    <br />
                    models and simulations using the
                    <br />
                    popular spreadsheet paradigm.
                </h3>

                <div className="mt-20 grid w-full grid-cols-3 gap-10">
                    <EnterAnimation className="bg-sidebar flex aspect-[1.5] w-full flex-col items-start justify-end rounded-md border p-7">
                        <Layers2
                            className="mb-4 size-8"
                            color="var(--selection-border)"
                        />

                        <h4 className="text-2xl font-medium">
                            Generalised
                            <br />
                            time and cell ranges
                        </h4>

                        <p className="text-md text-primary/65 mt-2 font-medium">
                            Use the built-in time to create time-aware models
                            with temporal dependencies.
                        </p>
                    </EnterAnimation>

                    <EnterAnimation className="bg-(--selection-justify-end relative flex aspect-[1.5] w-full scale-[1.1] flex-col items-start justify-end rounded-md border border-(--selection-border) bg-(--selection-bg) p-7">
                        <Box
                            className="mb-4 size-8"
                            color="var(--selection-border)"
                        />

                        <h4 className="text-2xl font-medium">
                            Discrete time
                            <br />
                            as the third dimension
                        </h4>

                        <p className="text-md text-primary/65 mt-2 font-medium">
                            Use the built-in time to create time-aware models
                            with temporal dependencies.
                        </p>

                        <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                    </EnterAnimation>

                    <EnterAnimation className="bg-sidebar flex aspect-[1.5] w-full flex-col items-start justify-end rounded-md border p-7">
                        <ChartLine
                            className="mb-4 size-8"
                            color="var(--selection-border)"
                        />

                        <h4 className="text-2xl font-medium">
                            Powerful
                            <br />
                            visualisation engine
                        </h4>

                        <p className="text-md text-primary/65 mt-2 font-medium">
                            Use the built-in time to create time-aware models
                            with temporal dependencies.
                        </p>
                    </EnterAnimation>
                </div>
            </div>
        </div>
    );
};
