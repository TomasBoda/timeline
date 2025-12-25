import { EducationScreen } from "@/screens/use-cases/education.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Education | The New Era Spreadsheet",
};

export default function Page() {
    return <EducationScreen />;
}
