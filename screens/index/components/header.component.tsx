import { Logo } from "@/components/logo.component";
import { Button } from "@/components/ui/button";
import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
    BookOpen,
    ChartCandlestick,
    ChartColumn,
    ChartNoAxesGantt,
    GraduationCap,
    Hammer,
    House,
    LibraryBig,
    LucideIcon,
    Mails,
    UsersRound,
} from "lucide-react";
import { ReactNode } from "react";
interface HeaderButtonProps {
    label: string;
    href?: string;
    children?: ReactNode;
}

const HeaderButton = ({ label, href, children }: HeaderButtonProps) => {
    if (!children) {
        return (
            <a href={href}>
                <Button variant="ghost" className="rounded-full px-3">
                    {label}
                </Button>
            </a>
        );
    }

    return (
        <HoverCard openDelay={0} closeDelay={50}>
            <HoverCardTrigger asChild>
                <Button variant="ghost" className="rounded-full px-3">
                    {label}
                </Button>
            </HoverCardTrigger>

            <HoverCardContent className="mt-2 w-auto rounded-2xl p-0 shadow-none">
                {children}
            </HoverCardContent>
        </HoverCard>
    );
};

interface ListItemProps {
    title: string;
    text: string;
    icon: LucideIcon;
    href?: string;
}

interface ListProps {
    items: ListItemProps[];
}

const List = ({ items }: ListProps) => {
    return (
        <div className="p-1">
            {items.map((item) => (
                <a
                    key={item.title}
                    href={item.href}
                    className="hover:bg-muted flex w-full cursor-default flex-row items-center rounded-xl p-1.5 transition-colors"
                >
                    <div className="bg-muted flex h-10 w-10 flex-col items-center justify-center rounded-lg border">
                        <item.icon className="text-primary size-5" />
                    </div>

                    <div className="ml-2.5 flex flex-col items-start">
                        <h3 className="text-sm font-medium">{item.title}</h3>
                        <p className="text-muted-foreground text-sm">
                            {item.text}
                        </p>
                    </div>
                </a>
            ))}
        </div>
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
                    <HeaderButton label="Product">
                        <List
                            items={[
                                {
                                    title: "For Traders",
                                    text: "Simulate trading strategies in real-time.",
                                    icon: ChartCandlestick,
                                    href: "/for-traders",
                                },
                                {
                                    title: "For Founders",
                                    text: "Build simple games and simulations.",
                                    icon: UsersRound,
                                    href: "/for-founders",
                                },
                                {
                                    title: "For Educators",
                                    text: "Build simple games and simulations.",
                                    icon: GraduationCap,
                                    href: "/for-educators",
                                },
                                {
                                    title: "For Researchers",
                                    text: "Build time-aware physics models.",
                                    icon: LibraryBig,
                                    href: "/for-researchers",
                                },
                            ]}
                        />
                    </HeaderButton>

                    <HeaderButton label="Pricing" href="/pricing" />

                    <HeaderButton label="About">
                        <List
                            items={[
                                {
                                    title: "Why Timeline",
                                    text: "Simulate trading strategies in real-time.",
                                    icon: ChartNoAxesGantt,
                                    href: "/why-timeline",
                                },
                                {
                                    title: "Company",
                                    text: "Build simple games and simulations.",
                                    icon: House,
                                    href: "/company",
                                },
                                {
                                    title: "Newsroom",
                                    text: "Build simple games and simulations.",
                                    icon: Mails,
                                    href: "/newsroom",
                                },
                            ]}
                        />
                    </HeaderButton>

                    <HeaderButton label="Docs">
                        <List
                            items={[
                                {
                                    title: "Fundamentals",
                                    text: "Simulate trading strategies in real-time.",
                                    icon: BookOpen,
                                    href: "/docs",
                                },
                                {
                                    title: "Features",
                                    text: "Build simple games and simulations.",
                                    icon: Hammer,
                                    href: "/docs/features/projects",
                                },
                                {
                                    title: "Visualisation",
                                    text: "Build simple games and simulations.",
                                    icon: ChartColumn,
                                    href: "/docs/visualisation/line-charts",
                                },
                            ]}
                        />
                    </HeaderButton>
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
