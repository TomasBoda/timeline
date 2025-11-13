import { Atom } from "lucide-react";

export const Logo = () => {
    return (
        /* eslint-disable-next-line @next/next/no-html-link-for-pages */
        <a href="/" className="cursor-default">
            <div className="bg-secondary rounded-md p-1.5">
                <Atom className="text-primary size-4" />
            </div>
        </a>
    );
};
