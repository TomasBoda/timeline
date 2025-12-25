import { TradingScreen } from "@/screens/use-cases/trading.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Trading | The New Era Spreadsheet",
};

export default function Page() {
    return <TradingScreen />;
}
