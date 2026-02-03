import { Header } from "./components/header.component";
import { FeaturesSection } from "./sections/features.section";
import { FooterSection } from "./sections/footer.section";
import { GetStartedSection } from "./sections/get-started.section";
import { HeroSection } from "./sections/hero.section";
import { IntroductionSection } from "./sections/introduction.section";
import { QuestionsSection } from "./sections/questions.section";

export const IndexScreen = () => {
    return (
        <div className="landing-geist bg-muted">
            <Header />
            <HeroSection />
            <IntroductionSection />
            <FeaturesSection />
            <GetStartedSection />
            <QuestionsSection />
            <FooterSection />
        </div>
    );
};
