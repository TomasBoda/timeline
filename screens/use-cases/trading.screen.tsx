import { Footer } from "../index/components/footer.component";
import { Header } from "../index/components/header.component";
import {
    Container,
    Description,
    Divider,
    Heading,
    Paragraph,
    TitleDesktop,
    TitleMobile,
    Video,
} from "./use-cases.screen";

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

            <Container>
                <TitleDesktop>
                    Prototype and{" "}
                    <span className="relative border-[1.5px] border-(--selection-border) bg-(--selection-bg) px-3 pt-0 pb-0">
                        backtest
                        <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                    </span>{" "}
                    trading
                    <br />
                    strategies in a matter of minutes.
                </TitleDesktop>

                <TitleMobile>
                    Prototype and backtest trading strategies in a matter of
                    minutes.
                </TitleMobile>

                <Description>
                    Design, build and prototype trading strategies with ease.
                </Description>

                <Divider />

                <Heading>Moving Average Crossover</Heading>

                <Paragraph>
                    Model the fast & slow moving averages of an asset price and
                    visualise in real-time.
                </Paragraph>

                <Video src="/showcase/trading-01.mp4" />

                <Divider />

                <Heading>Import your datasets</Heading>

                <Paragraph>
                    Backtest your strategies on your own custom datasets.
                </Paragraph>

                <Video src="/showcase/trading-02.mp4" />
            </Container>

            <Footer />
        </div>
    );
};
