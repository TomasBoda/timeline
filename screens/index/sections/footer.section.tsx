import { Logo } from "@/components/logo.component";
import { Button } from "@/components/ui/button";

interface ColumnProps {
    title: string;
    items: { label: string; href?: string }[];
}

const Column = ({ title, items }: ColumnProps) => (
    <div className="flex w-full flex-col items-start gap-3">
        <h4 className="text-primary text-md mb-3 font-medium tracking-tight">
            {title}
        </h4>

        {items.map((item) => (
            <a
                href={item.href}
                key={item.label}
                className="text-primary/60 text-md hover:text-primary cursor-default font-normal"
            >
                {item.label}
            </a>
        ))}
    </div>
);

export const FooterSection = () => (
    <div className="flex w-full flex-col items-center p-3 lg:p-5">
        <div className="bg-primary/5 flex w-full flex-col items-center rounded-3xl border">
            <div className="flex w-full max-w-[1400px] flex-col p-5 pb-10 md:p-20">
                <div className="lex w-full flex-col">
                    <div className="flex w-full flex-row items-end">
                        <div className="flex flex-col items-start">
                            <div className="mb-8">
                                <Logo variant="icon" href="/" />
                            </div>

                            <h2 className="text-primary text-3xl leading-[110%] font-medium tracking-tighter lg:text-5xl">
                                Start using sheets
                                <br />
                                that understand time.
                            </h2>
                        </div>

                        <div className="flex-1" />

                        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                        <a href="/spreadsheet">
                            <Button size="lg" className="mt-15 rounded-full">
                                Get started
                            </Button>
                        </a>
                    </div>

                    <div className="mt-15 flex w-full flex-col-reverse justify-between gap-10 lg:flex-row lg:items-center lg:gap-0">
                        <p className="text-primary/60 text-md">
                            © 2026 Timeline. All rights reserved.
                        </p>

                        <div className="flex flex-row items-center gap-5">
                            <a
                                href="/docs"
                                className="text-primary/60 text-md hover:text-primary cursor-default"
                            >
                                About
                            </a>

                            <a
                                href="/docs/features/projects"
                                className="text-primary/60 text-md hover:text-primary cursor-default"
                            >
                                Features
                            </a>

                            <a
                                href="/docs/visualisation/line-charts"
                                className="text-primary/60 text-md hover:text-primary cursor-default"
                            >
                                Visualisation
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);
