import { Logo } from "@/components/logo.component";
import { Button } from "@/components/ui/button";

export const Header = () => {
    return (
        <div className="fixed top-0 left-0 z-100 flex w-screen flex-row items-center justify-center pt-6">
            <div className="glass flex flex-row items-center rounded-full border bg-white p-1">
                <Logo className="ml-2 size-7" />

                <div className="mx-5 flex flex-row items-center">
                    <Button variant="ghost" className="rounded-full px-3">
                        Features
                    </Button>

                    <Button variant="ghost" className="rounded-full px-3">
                        About
                    </Button>

                    <Button variant="ghost" className="rounded-full px-3">
                        Pricing
                    </Button>

                    <Button variant="ghost" className="rounded-full px-3">
                        Docs
                    </Button>

                    <a
                        href="https://github.com/TomasBoda/timesheets"
                        target="_blank"
                    >
                        <Button variant="ghost" className="rounded-full px-3">
                            GitHub
                        </Button>
                    </a>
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
