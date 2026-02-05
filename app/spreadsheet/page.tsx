import { Model } from "@/api/model";
import { SpreadsheetScreen } from "@/screens/spreadsheet/spreadsheet.screen";
import { getServerSupabase } from "@/utils/supabase/server";
import { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
    title: "Spreadsheet | Timeline",
};

interface UserData {
    user: Model.User;
}

const fetchUserData = async (): Promise<UserData | undefined> => {
    const supabase = await getServerSupabase();
    const response = await supabase.auth.getUser();

    if (response.error || !response.data.user.id) {
        return undefined;
    }

    const getUserResponse = await supabase
        .from("users")
        .select("*")
        .eq("id", response.data.user.id)
        .overrideTypes<Model.User[]>();

    if (
        getUserResponse.error ||
        !getUserResponse.data ||
        getUserResponse.data.length !== 1
    ) {
        return undefined;
    }

    const user = getUserResponse.data[0];

    return { user };
};

export default async function Page() {
    const userData = await fetchUserData();

    const user = userData?.user;

    if (!user) {
        return redirect("/auth/sign-in");
    }

    return <SpreadsheetScreen user={user} />;
}
