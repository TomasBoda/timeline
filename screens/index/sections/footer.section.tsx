import { Logo } from "@/components/logo.component";
import { Button } from "@/components/ui/button";

interface ColumnProps {
    title: string;
    items: { label: string; href?: string }[];
}

const Column = ({ title, items }: ColumnProps) => {
    return (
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
};

export const FooterSection = () => {
    return (
        <div className="flex w-screen flex-col items-center p-3 lg:p-5">
            <div className="bg-primary/5 flex w-full flex-col items-center rounded-3xl border">
                <div className="flex w-full max-w-[1400px] flex-col p-5 pb-10 md:p-20">
                    <div className="lex w-full flex-col">
                        <div className="mb-8">
                            <Logo variant="icon" href="/" />
                        </div>

                        <h1 className="text-primary text-3xl leading-[110%] font-medium tracking-tighter lg:text-5xl">
                            Start using sheets
                            <br />
                            that understand time.
                        </h1>

                        <div className="mt-20 grid w-full grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
                            <Column
                                title="Product"
                                items={[
                                    {
                                        label: "Why Timeline",
                                        href: "/why-timeline",
                                    },
                                    { label: "Platform", href: "/platform" },
                                    { label: "Pricing", href: "/pricing" },
                                    { label: "What's new", href: "/whats-new" },
                                ]}
                            />

                            <Column
                                title="Solutions"
                                items={[
                                    {
                                        label: "For traders",
                                        href: "/for-traders",
                                    },
                                    {
                                        label: "For founders",
                                        href: "/for-founders",
                                    },
                                    {
                                        label: "For educators",
                                        href: "/for-educators",
                                    },
                                    {
                                        label: "For researchers",
                                        href: "/for-researchers",
                                    },
                                ]}
                            />

                            <Column
                                title="Company"
                                items={[
                                    { label: "About us", href: "/about" },
                                    { label: "Contact", href: "/contact" },
                                    { label: "Newsroom", href: "/newsroom" },
                                    { label: "Privacy", href: "/privacy" },
                                ]}
                            />

                            <Column
                                title="Resources"
                                items={[
                                    { label: "Blog", href: "/blog" },
                                    { label: "Documentation", href: "/docs" },
                                    {
                                        label: "Terms of Use",
                                        href: "/terms-of-use",
                                    },
                                    {
                                        label: "Privacy Policy",
                                        href: "/privacy-policy",
                                    },
                                ]}
                            />
                        </div>

                        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                        <a href="/spreadsheet">
                            <Button size="lg" className="mt-15 rounded-full">
                                Get started
                            </Button>
                        </a>

                        <div className="mt-15 flex w-full flex-col-reverse justify-between gap-10 lg:flex-row lg:items-center lg:gap-0">
                            <p className="text-primary/60 text-md">
                                © 2026 Timeline. All rights reserved.
                            </p>

                            <div className="flex flex-row items-center gap-5">
                                <p className="text-primary/60 text-md hover:text-primary cursor-default">
                                    Twitter
                                </p>

                                <p className="text-primary/60 text-md hover:text-primary cursor-default">
                                    LinkedIn
                                </p>

                                <p className="text-primary/60 text-md hover:text-primary cursor-default">
                                    GitHub
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
