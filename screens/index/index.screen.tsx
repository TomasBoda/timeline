import { Header } from "./components/header.component";
import { HeroView } from "./views/hero.view";

export const IndexScreen = () => {
    return (
        <div className="flex h-auto flex-col">
            <Header />

            <HeroView />
        </div>
    );
};
