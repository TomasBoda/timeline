import { IndexScreen } from "@/screens/index/index.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "TimeSheets",
};

export default function Page() {
    return <IndexScreen />;
}
