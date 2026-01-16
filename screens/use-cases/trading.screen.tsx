import { EnterAnimation } from "@/components/animations/enter.animation";
import { Separator } from "@/components/ui/separator";
import { Footer } from "../index/components/footer.component";
import { Header } from "../index/components/header.component";

export const TradingScreen = () => {
    return (
        <div className="bg-sidebar flex w-screen flex-col items-center">
            <link
                rel="preload"
                href="/showcase/trading-01.mp4"
                as="video"
                type="video/mp4"
            ></link>

            <link
                rel="preload"
                href="/showcase/trading-02.mp4"
                as="video"
                type="video/mp4"
            ></link>

            <Header />

            <div className="flex min-h-screen w-screen max-w-[1500px] flex-col items-start px-25 py-20 pt-40">
                <EnterAnimation>
                    <h1 className="text-primary text-6xl leading-[120%] font-normal tracking-tight">
                        Prototype and{" "}
                        <span className="relative border-[1.5px] border-(--selection-border) bg-(--selection-bg) px-3 pt-0 pb-0">
                            backtest
                            <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                        </span>{" "}
                        trading
                        <br />
                        strategies in a matter of minutes.
                    </h1>
                </EnterAnimation>

                <EnterAnimation>
                    <p className="text-primary mt-8 text-center text-2xl leading-[140%] font-medium">
                        Design, build and prototype trading strategies with
                        ease.
                    </p>
                </EnterAnimation>

                <Separator className="my-15" />

                <h3 className="text-primary text-4xl leading-[120%] font-medium tracking-tight">
                    Moving Average Crossover
                </h3>

                <p className="text-primary mt-4 text-center text-xl leading-[140%] font-normal">
                    Model the fast & slow moving averages of an asset price and
                    visualise in real-time.
                </p>

                <div className="bg-muted mt-10 w-full rounded-2xl border p-15">
                    <video
                        src="/showcase/trading-01.mp4"
                        autoPlay
                        muted
                        loop
                        className="w-full rounded-2xl border"
                    />
                </div>

                <Separator className="my-15" />

                <h3 className="text-primary text-4xl leading-[120%] font-medium tracking-tight">
                    Import your datasets
                </h3>

                <p className="text-primary mt-4 text-center text-xl leading-[140%] font-normal">
                    Backtest your strategies on your own custom datasets.
                </p>

                <div className="bg-muted mt-10 w-full rounded-2xl border p-15">
                    <video
                        src="/showcase/trading-02.mp4"
                        autoPlay
                        muted
                        loop
                        className="w-full rounded-2xl border"
                    />
                </div>
            </div>

            <Footer />
        </div>
    );
};
