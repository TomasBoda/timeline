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

export const EducationScreen = () => {
    return (
        <div className="bg-sidebar flex w-screen flex-col items-center">
            <link
                rel="preload"
                href="/showcase/education-01.mp4"
                as="video"
                type="video/mp4"
            ></link>

            <Header />

            <Container>
                <TitleDesktop>
                    <span className="relative border-[1.5px] border-(--selection-border) bg-(--selection-bg) px-3 pt-0 pb-0">
                        Education
                        <div className="absolute right-[-4px] bottom-[-4px] z-35 h-[8px] w-[8px] cursor-cell rounded-full bg-(--selection-border)" />
                    </span>{" "}
                    of simulations
                    <br />
                    made easy in the spreadsheet.
                </TitleDesktop>

                <TitleMobile>
                    Education of simulations made easy in the spreadsheet.
                </TitleMobile>

                <Description>
                    Great for creating interactive educational content with
                    spreadsheet-based simulations.
                </Description>

                <Divider />

                <Heading>Game Development</Heading>

                <Paragraph>
                    Create a fully playable Flappy Bird clone directly inside
                    the spreadsheet.
                </Paragraph>

                <Video src="/showcase/education-01.mp4" />
            </Container>

            <Footer />
        </div>
    );
};
