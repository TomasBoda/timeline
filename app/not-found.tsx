import { NotFoundScreen } from "@/screens/not-found/not-found.screen";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Page Not Found | Timeline",
    description: "The page you are looking for does not exist.",
};

export default function NotFound() {
    return <NotFoundScreen />;
}
