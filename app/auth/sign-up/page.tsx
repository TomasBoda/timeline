import { SignUpScreen } from "@/screens/auth/sign-up.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sign Up | Timeline",
};

export default function Page() {
    return <SignUpScreen />;
}
