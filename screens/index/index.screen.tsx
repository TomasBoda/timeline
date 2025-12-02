import { Footer } from "./components/footer.component";
import { Header } from "./components/header.component";
import { GetStartedView } from "./views/get-started.view";
import { HeroView } from "./views/hero.view";
import { InfoView } from "./views/info.view";
import { ModelsView } from "./views/models.view";
import { PricingView } from "./views/pricing.view";

export const IndexScreen = () => {
    return (
        <div className="relative flex h-auto flex-col">
            <div className="bg-primary-foreground absolute inset-0 h-full w-full bg-[radial-gradient(var(--dot)_1px,transparent_1px)] bg-size-[25px_25px]" />

            <div className="z-25">
                <Header />
                <HeroView />
                <InfoView />
                <PricingView />
                <ModelsView />
                <GetStartedView />
                <Footer />
            </div>
        </div>
    );
};
