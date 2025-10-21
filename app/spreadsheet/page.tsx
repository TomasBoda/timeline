import { SpreadsheetScreen } from "@/screens/spreadsheet/spreadsheet.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Spreadsheet | TimeSheets",
};

export default function Page() {
    return <SpreadsheetScreen />;
}
