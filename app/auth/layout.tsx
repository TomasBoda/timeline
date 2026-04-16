import { getServerSupabase } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

interface AuthLayoutProps {
    children: ReactNode;
}

export default async function AuthLayout({ children }: AuthLayoutProps) {
    const supabase = await getServerSupabase();
    if (!supabase) return children;

    const response = await supabase.auth.getUser();

    if (!response.error) {
        return redirect("/spreadsheet");
    }

    return children;
}
