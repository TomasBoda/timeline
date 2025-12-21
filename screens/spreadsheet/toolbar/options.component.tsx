import { Model } from "@/api/model";
import { List } from "@/components/list.component";
import { Separator } from "@/components/ui/separator";
import { Fragment } from "react";
import { AlignmentOptions } from "./options/alignment.options";
import { ClipboardOptions } from "./options/clipboard.options";
import { FontOptions } from "./options/font.options";
import { FunctionsOptions } from "./options/functions.options";
import { SimulationOptions } from "./options/simulation.options";
import { SpreadsheetOptions } from "./options/spreadsheet.options";
import { StyleOptions } from "./options/style.options";

interface OptionsProps {
    user?: Model.User;
    project?: Model.Project;
    datasets?: Model.Dataset[];
}

export const Options = ({ user, project, datasets }: OptionsProps) => {
    const options = [
        FunctionsOptions,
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
                        <Option
                            user={user}
                            project={project}
                            datasets={datasets}
                        />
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
