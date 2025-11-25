import { EnterAnimation } from "@/components/animations/enter.animation";
import { Box, ChartLine, Layers2 } from "lucide-react";

export const InfoView = () => {
    return (
        <div className="flex w-screen flex-col items-center border-t bg-white px-25 py-20">
            <div className="flex w-full max-w-[1500px] flex-col items-center">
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

                <div className="mt-25 grid w-full grid-cols-3 gap-12">
                    <EnterAnimation className="bg-sidebar flex aspect-[1.5] w-full flex-col items-start justify-end rounded-xl border p-7">
                        <Layers2
                            className="mb-4 size-8"
                            color="var(--selection-border)"
                        />

                        <h4 className="text-2xl leading-[120%] font-semibold">
                            Generalised
                            <br />
                            time and cell ranges
                        </h4>

                        <p className="text-md text-primary/65 mt-2 font-normal">
                            Use the built-in time to create time-aware models
                            with temporal dependencies.
                        </p>
                    </EnterAnimation>

                    <EnterAnimation className="bg-(--selection-justify-end relative flex aspect-[1.5] w-full scale-[1.1] flex-col items-start justify-end rounded-xl border border-(--selection-border) bg-(--selection-bg) p-7">
                        <Box
                            className="mb-4 size-8"
                            color="var(--selection-border)"
                        />

                        <h4 className="text-2xl leading-[120%] font-semibold">
                            Discrete time
                            <br />
                            as the third dimension
                        </h4>

                        <p className="text-md text-primary/65 mt-2 font-normal">
                            Use the built-in time to create time-aware models
                            with temporal dependencies.
                        </p>
                    </EnterAnimation>

                    <EnterAnimation className="bg-sidebar flex aspect-[1.5] w-full flex-col items-start justify-end rounded-xl border p-7">
                        <ChartLine
                            className="mb-4 size-8"
                            color="var(--selection-border)"
                        />

                        <h4 className="text-2xl leading-[120%] font-semibold">
                            Powerful
                            <br />
                            visualisation engine
                        </h4>

                        <p className="text-md text-primary/65 mt-2 font-normal">
                            Use the built-in time to create time-aware models
                            with temporal dependencies.
                        </p>
                    </EnterAnimation>
                </div>
            </div>
        </div>
    );
};
