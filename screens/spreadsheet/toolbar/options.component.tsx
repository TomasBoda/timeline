import { Separator } from "@/components/ui/separator";
import { Fragment } from "react";
import { AlignmentOptions } from "./options/alignment.options";
import { ClipboardOptions } from "./options/clipboard.options";
import { FontOptions } from "./options/font.options";
import { FormulaOptions } from "./options/formula.options";
import { SimulationOptions } from "./options/simulation.options";
import { StyleOptions } from "./options/style.options";

export const Options = () => {
    const options = [
        FormulaOptions,
        ClipboardOptions,
        FontOptions,
        StyleOptions,
        AlignmentOptions,
        SimulationOptions,
    ];

    return (
        <div className="flex w-full flex-row items-center p-2">
            {options.map((Option, index) => (
                <Fragment key={index}>
                    <Option />
                    {index < options.length - 1 && (
                        <Separator
                            orientation="vertical"
                            className="mx-2 h-5!"
                        />
                    )}
                </Fragment>
            ))}
        </div>
    );
};
