import { Logo } from "@/components/logo.component";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ChartNoAxesGantt } from "lucide-react";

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
        <div className="fixed top-0 left-0 z-100 flex w-screen flex-row items-center justify-center px-5 pt-3 md:px-0 md:pt-6">
            <div className="glass-header flex w-full flex-row items-center justify-between rounded-full border bg-white p-1 md:w-auto">
                <div className="ml-2">
                    <Logo variant="full" href="/" />
                </div>

                <div className="mx-6 hidden flex-row items-center md:flex">
                    <HeaderButton label="Use Cases" href="/use-cases" />

                    <HeaderButton label="Pricing" href="/pricing" />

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
