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

export const PhysicsScreen = () => {
    return (
        <div className="bg-sidebar flex w-screen flex-col items-center">
            <link
                rel="preload"
                href="/showcase/physics-01.mp4"
                as="video"
                type="video/mp4"
            ></link>

            <link
                rel="preload"
                href="/showcase/physics-02.mp4"
                as="video"
                type="video/mp4"
            ></link>

            <Header />

            <Container>
                <TitleDesktop>
                    Build dynamic{" "}
                    <span className="relative border-[1.5px] border-(--selection-border) bg-(--selection-bg) px-3 pt-0 pb-0">
                        physics
                        <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                    </span>{" "}
                    <br />
                    models that evolve over time.
                </TitleDesktop>

                <TitleMobile>
                    Build dynamic physics models that evolve over time.
                </TitleMobile>

                <Description>
                    Build and fine-tune time-aware physics models and
                    simulations.
                </Description>

                <Divider />

                <Heading>Planetary Orbit</Heading>

                <Paragraph>
                    Model the orbit of a planet around the sun and visualise in
                    real-time.
                </Paragraph>

                <Video src="/showcase/physics-01.mp4" />

                <Divider />

                <Heading>Cannonballs</Heading>

                <Paragraph>
                    Visualise the trajectory of a set of cannonballs in a
                    two-dimensional space.
                </Paragraph>

                <Video src="/showcase/physics-02.mp4" />
            </Container>

            <Footer />
        </div>
    );
};
