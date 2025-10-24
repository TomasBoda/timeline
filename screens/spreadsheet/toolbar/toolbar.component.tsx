import { Menu } from "./menu.component";
import { Options } from "./options.component";

export const Toolbar = () => {
    return (
        <div className="flex w-full flex-col items-start border-b">
            <Menu />
            <Options />
        </div>
    );
};
