import { Logo } from "@/components/logo.component";
import { Button } from "@/components/ui/button";

export const Header = () => {
    return (
        <div className="fixed top-0 left-0 z-100 flex w-screen flex-row items-center justify-center pt-6">
            <div className="glass flex flex-row items-center rounded-full border bg-white p-1">
                <Logo className="ml-4" />

                <div className="mx-5 flex flex-row items-center">
                    <Button variant="ghost" className="rounded-full px-3">
                        Solutions
                    </Button>

                    <a href="/use-cases">
                        <Button variant="ghost" className="rounded-full px-3">
                            Use Cases
                        </Button>
                    </a>

                    <Button variant="ghost" className="rounded-full px-3">
                        Pricing
                    </Button>

                    <a href="/docs">
                        <Button variant="ghost" className="rounded-full px-3">
                            Docs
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
