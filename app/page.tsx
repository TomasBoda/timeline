import { IndexScreen } from "@/screens/index/index.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "The New Era Spreadsheet",
};

export default function Page() {
    return <IndexScreen />;
}
