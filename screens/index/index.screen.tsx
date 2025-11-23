import { Header } from "./components/header.component";
import { FeaturesView } from "./views/features.view";
import { FooterView } from "./views/footer.view";
import { GetStartedView } from "./views/get-started.view";
import { HeroView } from "./views/hero.view";
import { InfoView } from "./views/info.view";
import { PricingView } from "./views/pricing.view";

export const IndexScreen = () => {
    return (
        <div className="flex h-auto flex-col">
            <Header />
            <HeroView />
            {/* <FeaturesView /> */}
            {/* <InfoView /> */}
            {/* <PricingView /> */}
            {/* <FooterView /> */}
            {/* <GetStartedView /> */}
        </div>
    );
};
