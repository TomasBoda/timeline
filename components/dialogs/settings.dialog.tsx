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

import { Api } from "@/api/api";
import { Model } from "@/api/model";
import { Checkbox } from "@/components/ui/checkbox";
import {
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { DIALOGS, useDialog } from "@/hooks/useDialog";
import { MessageType, useMessage } from "@/hooks/useMessage";
import { MouseEvent, useState } from "react";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { Spinner } from "../ui/spinner";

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
    const message = useMessage();

    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const onChangePasswordClick = async () => {
        if (oldPassword.trim() === "") {
            message.show(MessageType.Error, "Old password cannot be empty");
            return;
        }

        if (newPassword.trim() === "") {
            message.show(MessageType.Error, "New password cannot be empty");
            return;
        }

        setLoading(true);

        const response = await Api.Auth.changePassword({
            user,
            oldPassword: oldPassword.trim(),
            newPassword: newPassword.trim(),
        });

        if (response.error) {
            setLoading(false);
            message.show(MessageType.Error, response.error);
            return;
        }

        setLoading(false);
        message.show(MessageType.Success, "Password updated successfully");

        setOldPassword("");
        setNewPassword("");
    };

    return (
        <div className="flex h-full w-full flex-col items-start gap-1">
            <h1 className="text-xl font-semibold">Account</h1>
            <p className="text-muted-foreground text-sm">
                Manage your account settings and preferences.
            </p>

            <FieldGroup className="mt-5">
                <FieldSet className="gap-3">
                    <FieldLegend className="mb-2">
                        Account information
                    </FieldLegend>

                    <FieldDescription>
                        View your account information.
                    </FieldDescription>

                    <FieldGroup className="grid grid-cols-2 gap-3">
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
                </FieldSet>
            </FieldGroup>

            <Separator className="my-5" />

            <FieldGroup>
                <FieldSet className="gap-3">
                    <FieldLegend className="mb-2">Change password</FieldLegend>
                    <FieldDescription>Change your password.</FieldDescription>

                    <FieldGroup className="grid grid-cols-2 gap-3">
                        <Field className="gap-2">
                            <FieldLabel>Old password</FieldLabel>

                            <Input
                                type="password"
                                placeholder="Old password"
                                value={oldPassword}
                                onChange={(e) => setOldPassword(e.target.value)}
                            />
                        </Field>

                        <Field className="gap-2">
                            <FieldLabel>New password</FieldLabel>

                            <Input
                                type="password"
                                placeholder="Repeat password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                        </Field>
                    </FieldGroup>

                    <Button
                        className="mt-3 self-start rounded-full"
                        onClick={onChangePasswordClick}
                        disabled={loading}
                    >
                        {loading && <Spinner />}
                        Update
                    </Button>
                </FieldSet>
            </FieldGroup>
        </div>
    );
};

interface SettingsDialogProps {
    user?: Model.User;
    onClose?: () => void;
}

export const SettingsDialog = ({ user, onClose }: SettingsDialogProps) => {
    const dialog = useDialog();

    const [tab, setTab] = useState("appearance");

    const onSignOutClick = async (event: MouseEvent<HTMLDivElement>) => {
        event.preventDefault();
        onClose?.();

        setTimeout(() => {
            dialog.open(DIALOGS.AUTH.SIGN_OUT);
        }, 250);
    };

    return (
        <DialogContent className="overflow-hidden p-0 md:max-h-[500px] md:max-w-[700px] lg:max-w-[800px]">
            <DialogTitle className="sr-only">Settings</DialogTitle>
            <DialogDescription className="sr-only">
                Customize your settings here.
            </DialogDescription>

            <SidebarProvider className="items-start">
                <Sidebar collapsible="none" className="hidden border-r md:flex">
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
                            <SidebarGroupLabel>Personalise</SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenuItem>
                                    <SidebarMenuButton asChild>
                                        <div
                                            className="cursor-default"
                                            onClick={() => setTab("appearance")}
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
                                            onClick={() => setTab("language")}
                                        >
                                            <Globe />
                                            <span>Language</span>
                                        </div>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarGroupContent>
                        </SidebarGroup>

                        {user && (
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
                                        <SidebarMenuButton asChild>
                                            <div
                                                className="cursor-default"
                                                onClick={onSignOutClick}
                                            >
                                                <LogOut />
                                                <span>Sign out</span>
                                            </div>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarGroupContent>
                            </SidebarGroup>
                        )}
                    </SidebarContent>
                </Sidebar>

                <div className="h-full w-full px-6 py-5">
                    {tab === "general" && <GeneralTab />}
                    {tab === "accessibility" && <AccessibilityTab />}
                    {tab === "privacy" && <PrivacyTab />}
                    {tab === "appearance" && <AppearanceTab />}
                    {tab === "account" && user && <AccountTab user={user} />}
                    {tab === "language" && <LanguageTab />}
                </div>
            </SidebarProvider>
        </DialogContent>
    );
};
