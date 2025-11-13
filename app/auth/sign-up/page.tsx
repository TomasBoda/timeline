import { SignUpScreen } from "@/screens/auth/sign-up.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sign Up | TimeSheets",
};

export default function Page() {
    return <SignUpScreen />;
}
