import { Grid } from "../components/grid.component";

interface RangeItemProps {
    title: string;
    text: string;
    layers: number[][];
}

const RangeItem = ({ title, text, layers }: RangeItemProps) => {
    return (
        <div className="w-full">
            <div className="bg-sidebar w-full rounded-xl border p-25 pb-15">
                <div className="translate-x-[-40px]">
                    <Grid layers={layers} />
                </div>
            </div>

            <h4 className="mt-4 text-xl font-bold">{title}</h4>

            <p className="text-primary text-md mt-1 font-normal"> {text}</p>
        </div>
    );
};

export const RangesView = () => {
    return (
        <div className="relative flex w-screen flex-col items-center">
            <div className="flex h-full w-full flex-col items-center p-20">
                <h2 className="text-primary text-center text-5xl leading-[110%] font-bold tracking-tight!">
                    Three dimensions.
                    <br />
                    Directly in the spreadsheet.
                </h2>

                <p className="text-primary mt-5 text-center text-xl leading-[140%] font-medium">
                    Select any three-dimensional cell range in time and space.
                </p>

                <div className="mt-15 grid w-full grid-cols-3 gap-10">
                    <RangeItem
                        title="Single Cell"
                        text="Select a single cell value in the current time step."
                        layers={[
                            [0, 0, 0, 0, 0, 1, 0, 0, 0],
                            [0, 0, 0, 0, 0, 0, 0, 0, 0],
                            [0, 0, 0, 0, 0, 0, 0, 0, 0],
                        ]}
                    />
                    <RangeItem
                        title="Time-aware Cell"
                        text="Select a single cell value in previous time step"
                        layers={[
                            [0, 0, 0, 0, 0, 0, 0, 0, 0],
                            [0, 0, 0, 0, 0, 1, 0, 0, 0],
                            [0, 0, 0, 0, 0, 0, 0, 0, 0],
                        ]}
                    />
                    <RangeItem
                        title="Time Range"
                        text="Select a range of previous values of a cell."
                        layers={[
                            [0, 0, 0, 0, 0, 1, 0, 0, 0],
                            [0, 0, 0, 0, 0, 1, 0, 0, 0],
                            [0, 0, 0, 0, 0, 1, 0, 0, 0],
                        ]}
                    />
                    <RangeItem
                        title="Cell Range"
                        text="Select a range of cells in the current time step."
                        layers={[
                            [0, 1, 1, 0, 1, 1, 0, 0, 0],
                            [0, 0, 0, 0, 0, 0, 0, 0, 0],
                            [0, 0, 0, 0, 0, 0, 0, 0, 0],
                        ]}
                    />
                    <RangeItem
                        title="Time-aware Range"
                        text="Select a range of cells in previous time steps."
                        layers={[
                            [0, 0, 0, 0, 0, 0, 0, 0, 0],
                            [0, 1, 1, 0, 1, 1, 0, 0, 0],
                            [0, 0, 0, 0, 0, 0, 0, 0, 0],
                        ]}
                    />
                    <RangeItem
                        title="Three-dimensional Range"
                        text="Select a three-dimensional range of cells."
                        layers={[
                            [0, 1, 1, 0, 1, 1, 0, 0, 0],
                            [0, 1, 1, 0, 1, 1, 0, 0, 0],
                            [0, 1, 1, 0, 1, 1, 0, 0, 0],
                        ]}
                    />
                </div>
            </div>
        </div>
    );
};
