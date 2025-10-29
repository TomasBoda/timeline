"use client";

import {
    Globe,
    HomeIcon,
    Keyboard,
    Lock,
    LogOut,
    Moon,
    Paintbrush,
    Sun,
    UserRound,
} from "lucide-react";

import { Model } from "@/api/model";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
} from "@/components/ui/sidebar";
import { getClientSupabase } from "@/utils/supabase/client";
import { MouseEvent, ReactNode, useState } from "react";
import { Checkbox } from "../ui/checkbox";
import { Field, FieldContent, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Spinner } from "../ui/spinner";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

const GeneralTab = () => {
    return (
        <div className="flex h-full w-full flex-col items-start gap-1">
            <h1 className="text-xl font-semibold">General</h1>
            <p className="text-muted-foreground text-sm">
                Configure your general settings.
            </p>
        </div>
    );
};

const AccessibilityTab = () => {
    return (
        <div className="flex h-full w-full flex-col items-start gap-1">
            <h1 className="text-xl font-semibold">Accessibility</h1>
            <p className="text-muted-foreground text-sm">
                Customize your accessibility settings.
            </p>
        </div>
    );
};

const PrivacyTab = () => {
    return (
        <div className="flex h-full w-full flex-col items-start gap-1">
            <h1 className="text-xl font-semibold">Privacy</h1>
            <p className="text-muted-foreground text-sm">
                Customize your privacy settings.
            </p>
        </div>
    );
};
const AppearanceTab = () => {
    const [theme, setTheme] = useState("light");

    return (
        <div className="flex h-full w-full flex-col items-start gap-1">
            <h1 className="text-xl font-semibold">Appearance</h1>
            <p className="text-muted-foreground text-sm">
                Customize your appearance settings.
            </p>

            <FieldGroup className="mt-3 gap-3">
                <Field className="gap-2">
                    <FieldLabel>Theme</FieldLabel>

                    <FieldContent className="flex flex-row gap-2">
                        <Label className="hover:bg-accent/50 flex w-full items-start gap-5 rounded-lg border p-3 has-aria-checked:border-[rgb(140,108,209)] has-aria-checked:bg-[rgba(140,108,209,0.1)] dark:has-aria-checked:border-blue-900 dark:has-aria-checked:bg-blue-950">
                            <Checkbox
                                checked={theme === "light"}
                                defaultChecked={theme === "light"}
                                onCheckedChange={(value) =>
                                    setTheme(
                                        (value as boolean) ? "light" : "dark",
                                    )
                                }
                                className="data-[state=checked]:border-[rgb(140,108,209)] data-[state=checked]:bg-[rgb(140,108,209)] data-[state=checked]:text-white dark:data-[state=checked]:border-[rgb(140,108,209)] dark:data-[state=checked]:bg-blue-700"
                            />

                            <div className="grid gap-1.5 font-normal">
                                <Sun className="mb-2 size-5" />

                                <p className="text-sm leading-none font-medium">
                                    Light mode
                                </p>
                                <p className="text-muted-foreground text-sm">
                                    Enable light mode.
                                </p>
                            </div>
                        </Label>

                        <Label className="hover:bg-accent/50 flex w-full items-start gap-5 rounded-lg border p-3 has-aria-checked:border-[rgb(140,108,209)] has-aria-checked:bg-[rgba(140,108,209,0.1)] dark:has-aria-checked:border-blue-900 dark:has-aria-checked:bg-blue-950">
                            <Checkbox
                                checked={theme === "dark"}
                                defaultChecked={theme === "dark"}
                                onCheckedChange={(value) =>
                                    setTheme(
                                        (value as boolean) ? "dark" : "light",
                                    )
                                }
                                className="data-[state=checked]:border-[rgb(140,108,209)] data-[state=checked]:bg-[rgb(140,108,209)] data-[state=checked]:text-white dark:data-[state=checked]:border-[rgb(140,108,209)] dark:data-[state=checked]:bg-blue-700"
                            />

                            <div className="grid gap-1.5 font-normal">
                                <Moon className="mb-2 size-5" />

                                <p className="text-sm leading-none font-medium">
                                    Dark mode
                                </p>
                                <p className="text-muted-foreground text-sm">
                                    Enable dark mode.
                                </p>
                            </div>
                        </Label>
                    </FieldContent>
                </Field>
            </FieldGroup>
        </div>
    );
};

const LanguageTab = () => {
    return (
        <div className="flex h-full w-full flex-col items-start gap-1">
            <h1 className="text-xl font-semibold">Language</h1>
            <p className="text-muted-foreground text-sm">
                Customize your language settings.
            </p>
        </div>
    );
};
interface AccountTabProps {
    user: Model.User;
}

const AccountTab = ({ user }: AccountTabProps) => {
    return (
        <div className="flex h-full w-full flex-col items-start gap-1">
            <h1 className="text-xl font-semibold">Account</h1>
            <p className="text-muted-foreground text-sm">
                Manage your account settings and preferences.
            </p>

            <FieldGroup className="mt-3 gap-3">
                <Field className="gap-2">
                    <FieldLabel>Name</FieldLabel>

                    <Input
                        type="text"
                        placeholder="Name"
                        value={user.name}
                        disabled
                    />
                </Field>

                <Field className="gap-2">
                    <FieldLabel>E-mail</FieldLabel>

                    <Input
                        type="text"
                        placeholder="E-mail"
                        value={user.email}
                        disabled
                    />
                </Field>
            </FieldGroup>
        </div>
    );
};

interface SettingsDialogProps {
    trigger: ReactNode;
    user: Model.User;
}

export const SettingsDialog = ({ trigger, user }: SettingsDialogProps) => {
    const [open, setOpen] = useState(false);
    const [tab, setTab] = useState("appearance");
    const [loading, setLoading] = useState(false);

    const signOut = async (event: MouseEvent<HTMLDivElement>) => {
        event.preventDefault();

        setLoading(true);
        const supabase = getClientSupabase();
        await supabase.auth.signOut();
        window.location.reload();
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <Tooltip delayDuration={500}>
                <TooltipTrigger asChild>
                    <DialogTrigger asChild>{trigger}</DialogTrigger>
                </TooltipTrigger>
                <TooltipContent>Settings</TooltipContent>
            </Tooltip>

            <DialogContent className="overflow-hidden p-0 md:max-h-[500px] md:max-w-[700px] lg:max-w-[800px]">
                <DialogTitle className="sr-only">Settings</DialogTitle>
                <DialogDescription className="sr-only">
                    Customize your settings here.
                </DialogDescription>

                <SidebarProvider className="items-start">
                    <Sidebar
                        collapsible="none"
                        className="hidden border-r md:flex"
                    >
                        <SidebarContent className="gap-0">
                            <SidebarGroup>
                                <SidebarGroupLabel>General</SidebarGroupLabel>
                                <SidebarGroupContent>
                                    <SidebarMenu>
                                        <SidebarMenuItem>
                                            <SidebarMenuButton asChild>
                                                <div
                                                    className="cursor-default"
                                                    onClick={() =>
                                                        setTab("general")
                                                    }
                                                >
                                                    <HomeIcon />
                                                    <span>General</span>
                                                </div>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>

                                        <SidebarMenuItem>
                                            <SidebarMenuButton asChild>
                                                <div
                                                    className="cursor-default"
                                                    onClick={() =>
                                                        setTab("accessibility")
                                                    }
                                                >
                                                    <Keyboard />
                                                    <span>Accessibility</span>
                                                </div>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>

                                        <SidebarMenuItem>
                                            <SidebarMenuButton asChild>
                                                <div
                                                    className="cursor-default"
                                                    onClick={() =>
                                                        setTab("privacy")
                                                    }
                                                >
                                                    <Lock />
                                                    <span>Privacy</span>
                                                </div>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    </SidebarMenu>
                                </SidebarGroupContent>
                            </SidebarGroup>

                            <SidebarGroup>
                                <SidebarGroupLabel>
                                    Personalise
                                </SidebarGroupLabel>
                                <SidebarGroupContent>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <div
                                                className="cursor-default"
                                                onClick={() =>
                                                    setTab("appearance")
                                                }
                                            >
                                                <Paintbrush />
                                                <span>Appearance</span>
                                            </div>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>

                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <div
                                                className="cursor-default"
                                                onClick={() =>
                                                    setTab("language")
                                                }
                                            >
                                                <Globe />
                                                <span>Language</span>
                                            </div>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarGroupContent>
                            </SidebarGroup>

                            <SidebarGroup>
                                <SidebarGroupLabel>Account</SidebarGroupLabel>
                                <SidebarGroupContent>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton asChild>
                                            <div
                                                className="cursor-default"
                                                onClick={() =>
                                                    setTab("account")
                                                }
                                            >
                                                <UserRound />
                                                <span>Account</span>
                                            </div>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>

                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            asChild
                                            disabled={loading}
                                        >
                                            <div
                                                className="cursor-default"
                                                onClick={signOut}
                                            >
                                                {loading ? (
                                                    <Spinner />
                                                ) : (
                                                    <LogOut />
                                                )}
                                                <span>Sign out</span>
                                            </div>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarGroupContent>
                            </SidebarGroup>
                        </SidebarContent>
                    </Sidebar>

                    <div className="h-full w-full px-6 py-5">
                        {tab === "general" && <GeneralTab />}
                        {tab === "accessibility" && <AccessibilityTab />}
                        {tab === "privacy" && <PrivacyTab />}
                        {tab === "appearance" && <AppearanceTab />}
                        {tab === "account" && <AccountTab user={user} />}
                        {tab === "language" && <LanguageTab />}
                    </div>
                </SidebarProvider>
            </DialogContent>
        </Dialog>
    );
};
