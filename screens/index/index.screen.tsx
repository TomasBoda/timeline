import { Footer } from "./components/footer.component";
import { Header } from "./components/header.component";
import { HeroView } from "./views/hero.view";
import { PricingView } from "./views/pricing.view";

export const IndexScreen = () => {
    return (
        <div className="relative flex h-auto flex-col">
            <div className="bg-primary-foreground absolute inset-0 h-full w-full bg-[radial-gradient(var(--dot)_1px,transparent_1px)] bg-size-[25px_25px]" />

            <div className="z-25">
                <Header />

                <HeroView />
                <PricingView />
                {/* <InfoView />
                <PricingView />
                <ModelsView />
                <GetStartedView /> */}
                <Footer />
            </div>
        </div>
    );
};
