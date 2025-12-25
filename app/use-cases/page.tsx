import { UseCasesScreen } from "@/screens/use-cases/use-cases.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Use Cases | The New Era Spreadsheet",
};

export default function Page() {
    return <UseCasesScreen />;
}
