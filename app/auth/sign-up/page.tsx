import { SignUpScreen } from "@/screens/auth";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sign Up | Timeline",
};

export default function Page() {
    return <SignUpScreen />;
}
