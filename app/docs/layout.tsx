import DocsLayout from "@/screens/docs/docs.layout";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
    title: "Documentation | Timeline",
};

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return <DocsLayout>{children}</DocsLayout>;
}
