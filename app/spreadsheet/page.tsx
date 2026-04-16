import { ServerApi } from "@/api/api.server";
import { SpreadsheetScreen } from "@/screens/spreadsheet/spreadsheet.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Spreadsheet | Timeline",
};

export default async function Page() {
    const user = await ServerApi.Auth.getAuthUser();

    return <SpreadsheetScreen user={user} />;
}
