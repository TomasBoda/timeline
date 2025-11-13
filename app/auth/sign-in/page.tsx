import { SignInScreen } from "@/screens/auth/sign-in.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sign In | TimeSheets",
};

export default function Page() {
    return <SignInScreen />;
}
