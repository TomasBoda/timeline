import { getServerSupabase } from "@/utils/supabase/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
    title: "TimeSheets",
};

export default async function Page() {
    const supabase = await getServerSupabase();
    const response = await supabase.auth.getUser();

    if (response.error) {
        return redirect("/auth/sign-in");
    }

    return redirect("/spreadsheet");
}
