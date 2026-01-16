import { EnterAnimation } from "@/components/animations/enter.animation";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";
import { Footer } from "../index/components/footer.component";
import { Header } from "../index/components/header.component";

interface CardProps {
    title: ReactNode;
    text: ReactNode;
    href: string;
}

const Card = ({ title, text, href }: CardProps) => {
    return (
        <a
            href={href}
            className="hover:bg-muted flex w-full cursor-default flex-row items-center justify-between border bg-white p-8 pr-12 transition-colors hover:[&_svg]:rotate-45 hover:[&_svg]:text-(--selection-border)"
        >
            <div className="flex flex-col items-start">
                <h3 className="text-2xl font-medium">{title}</h3>
                <p className="text-primary/65 mt-2 text-xl font-normal">
                    {text}
                </p>
            </div>

            <ArrowRight className="size-7 transition-all" />
        </a>
    );
};

export const UseCasesScreen = () => {
    return (
        <div className="bg-sidebar flex w-screen flex-col items-center">
            <Header />

            <div className="flex min-h-screen w-screen max-w-[1500px] flex-col items-start px-25 py-20 pt-40">
                <EnterAnimation>
                    <h1 className="text-primary text-6xl leading-[120%] font-normal tracking-tight">
                        We&apos;ve never realized how
                        <br />
                        much can be{" "}
                        <span className="relative border-[1.5px] border-(--selection-border) bg-(--selection-bg) px-3 pt-0 pb-0">
                            achieved
                            <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                        </span>{" "}
                        with time.
                    </h1>
                </EnterAnimation>

                <EnterAnimation>
                    <p className="text-primary mt-8 text-center text-2xl leading-[140%] font-medium">
                        Explore the various use cases for the spreadsheet with
                        built-in time.
                    </p>
                </EnterAnimation>

                <EnterAnimation className="w-full" delay={0.2}>
                    <div className="mt-15 flex w-full flex-col gap-5">
                        <Card
                            title="Timeline for Trading"
                            text="Next-level tool for trading strategy prototyping and backtesting."
                            href="/use-cases/trading"
                        />

                        <Card
                            title="Timeline for Physics"
                            text="Build & visualise time-aware physics models and simulations."
                            href="/use-cases/physics"
                        />

                        <Card
                            title="Timeline for Education"
                            text="Create interactive educational content with time-aware simulations."
                            href="/use-cases/education"
                        />
                    </div>
                </EnterAnimation>
            </div>

            <Footer />
        </div>
    );
};
