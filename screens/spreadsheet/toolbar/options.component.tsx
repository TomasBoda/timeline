import { List } from "@/components/list.component";
import { Separator } from "@/components/ui/separator";
import { Fragment } from "react";
import { AlignmentOptions } from "./options/alignment.options";
import { ClipboardOptions } from "./options/clipboard.options";
import { FontOptions } from "./options/font.options";
import { SimulationOptions } from "./options/simulation.options";
import { SpreadsheetOptions } from "./options/spreadsheet.options";
import { StyleOptions } from "./options/style.options";

export const Options = () => {
    const options = [
        ClipboardOptions,
        FontOptions,
        StyleOptions,
        AlignmentOptions,
        SpreadsheetOptions,
        SimulationOptions,
    ];

    return (
        <div className="flex w-full flex-row items-center p-2">
            <List
                items={options}
                render={(Option, index) => (
                    <Fragment key={index}>
                        <Option />
                        {index < options.length - 1 && (
                            <Separator
                                orientation="vertical"
                                className="mx-2 h-5!"
                            />
                        )}
                    </Fragment>
                )}
            />
        </div>
    );
};
