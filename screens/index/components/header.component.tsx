import { Logo } from "@/components/logo.component";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeaderButtonProps {
    label: string;
    href?: string;
    className?: string;
}

const HeaderButton = ({ label, href, className }: HeaderButtonProps) => {
    return (
        <a href={href}>
            <Button
                variant="ghost"
                className={cn("rounded-full px-3", className)}
            >
                {label}
            </Button>
        </a>
    );
};

export const Header = () => {
    return (
        <div className="fixed top-0 left-0 z-100 flex w-screen flex-row items-center justify-center px-5 pt-6 md:px-0">
            <div className="glass flex w-full flex-row items-center rounded-full border bg-white p-1 md:w-auto">
                <Logo className="ml-4" />

                <div className="flex-1 md:hidden" />

                <div className="mx-5 flex flex-row items-center">
                    <HeaderButton
                        label="Use Cases"
                        href="/use-cases"
                        className="hidden md:block"
                    />
                    <HeaderButton
                        label="Pricing"
                        href="/#pricing"
                        className="hidden md:block"
                    />
                    <HeaderButton label="Docs" href="/docs" />
                </div>

                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/spreadsheet">
                    <Button variant="default" className="rounded-full">
                        Get started
                    </Button>
                </a>
            </div>
        </div>
    );
};
