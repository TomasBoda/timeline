import { SignInScreen } from "@/screens/auth";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sign In | Timeline",
};

export default function Page() {
    return <SignInScreen />;
}
