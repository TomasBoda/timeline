import { EnterAnimation } from "@/components/animations/enter.animation";
import { Separator } from "@/components/ui/separator";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";
import { Footer } from "../index/components/footer.component";
import { Header } from "../index/components/header.component";

export const Container = ({ children }: { children: ReactNode }) => (
    <div className="flex min-h-screen w-screen max-w-[1500px] flex-col items-start px-5 py-20 pt-30 md:px-25 md:pt-40">
        {children}
    </div>
);

export const TitleDesktop = ({ children }: { children: ReactNode }) => (
    <EnterAnimation className="hidden md:block">
        <h1 className="text-primary text-6xl leading-[120%] font-normal tracking-tight">
            {children}
        </h1>
    </EnterAnimation>
);

export const TitleMobile = ({ children }: { children: ReactNode }) => (
    <EnterAnimation className="block md:hidden">
        <h1 className="text-primary text-4xl leading-[120%] font-normal tracking-tight">
            {children}
        </h1>
    </EnterAnimation>
);

export const Description = ({ children }: { children: ReactNode }) => (
    <EnterAnimation>
        <p className="text-primary mt-8 text-xl leading-[140%] font-normal md:text-2xl">
            {children}
        </p>
    </EnterAnimation>
);

export const Heading = ({ children }: { children: ReactNode }) => (
    <h3 className="text-primary text-2xl leading-[120%] font-medium tracking-tight md:text-4xl">
        {children}
    </h3>
);

export const Paragraph = ({ children }: { children: ReactNode }) => (
    <p className="text-primary mt-4 text-lg leading-[140%] font-normal md:text-xl">
        {children}
    </p>
);

export const Video = ({ src }: { src: string }) => (
    <>
        <div className="bg-muted mt-10 hidden w-full rounded-2xl border p-15 md:block">
            <video
                src={src}
                autoPlay
                muted
                loop
                className="w-full rounded-2xl border"
            />
        </div>

        <video
            src={src}
            autoPlay
            controls
            muted
            loop
            className="mt-5 block w-full rounded-lg border md:hidden"
        />
    </>
);

export const Divider = () => <Separator className="my-10 md:my-15" />;

interface CardProps {
    title: ReactNode;
    text: ReactNode;
    href: string;
}

const Card = ({ title, text, href }: CardProps) => {
    return (
        <a
            href={href}
            className="hover:bg-muted flex w-full cursor-default flex-row items-center justify-between border bg-white p-7 transition-colors md:p-8 md:pr-12 hover:[&_svg]:rotate-45 hover:[&_svg]:text-(--selection-border)"
        >
            <div className="flex flex-col items-start">
                <h3 className="text-2xl font-medium">{title}</h3>
                <p className="text-primary/65 mt-2 text-lg font-normal md:text-xl">
                    {text}
                </p>
            </div>

            <ArrowRight className="hidden size-7 transition-all md:block" />
        </a>
    );
};

export const UseCasesScreen = () => {
    return (
        <div className="bg-sidebar flex w-screen flex-col items-center">
            <Header />

            <Container>
                <TitleDesktop>
                    We&apos;ve never realized how
                    <br />
                    much can be{" "}
                    <span className="relative border-[1.5px] border-(--selection-border) bg-(--selection-bg) px-3 pt-0 pb-0">
                        achieved
                        <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                    </span>{" "}
                    with time.
                </TitleDesktop>

                <TitleMobile>
                    We&apos;ve never realized how much can be achieved with
                    time.
                </TitleMobile>

                <Description>
                    Explore the various use cases for the spreadsheet with
                    built-in time.
                </Description>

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
            </Container>

            <Footer />
        </div>
    );
};
