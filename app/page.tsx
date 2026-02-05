import { IndexScreen } from "@/screens/index/index.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Spreadsheet for Time-Aware Data",
    description:
        "Real-world data lives in time, not in static tables. Our spreadsheet understands that. Build dynamic, time-aware models and simulations.",
};

export default function Page() {
    return <IndexScreen />;
}
