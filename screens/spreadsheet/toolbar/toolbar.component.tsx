import { Menu } from "./menu.component";
import { Options } from "./options.component";

export const Toolbar = () => {
    return (
        <div className="w-full flex flex-col items-start border-b">
            <Menu />
            <Options />
        </div>
    );
};
