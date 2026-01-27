"use client";

import { Lock, LogOut, UserRound } from "lucide-react";

import { Api } from "@/api/api";
import { Model } from "@/api/model";
import {
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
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
        </div>
    );
};

interface PasswordTabProps {
    user: Model.User;
}

const PasswordTab = ({ user }: PasswordTabProps) => {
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
            <h1 className="text-xl font-semibold">Password</h1>
            <p className="text-muted-foreground text-sm">
                Manage your account password settings.
            </p>

            <FieldGroup className="mt-5">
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
                                placeholder="New password"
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
    user: Model.User;
    onClose?: () => void;
}

export const SettingsDialog = ({ user, onClose }: SettingsDialogProps) => {
    const dialog = useDialog();

    const [tab, setTab] = useState("account");

    const onSignOutClick = async (event: MouseEvent<HTMLDivElement>) => {
        event.preventDefault();
        onClose?.();

        setTimeout(() => {
            dialog.open(DIALOGS.AUTH.SIGN_OUT);
        }, 250);
    };

    return (
        <DialogContent className="overflow-hidden p-0 md:max-h-[450px] md:max-w-[750px]">
            <DialogTitle className="sr-only">Settings</DialogTitle>
            <DialogDescription className="sr-only">
                Customize your settings here.
            </DialogDescription>

            <SidebarProvider className="items-start">
                <Sidebar collapsible="none" className="hidden border-r md:flex">
                    <SidebarContent className="gap-0">
                        <SidebarGroup>
                            <SidebarGroupLabel>Account</SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenuItem>
                                    <SidebarMenuButton asChild>
                                        <div
                                            className="cursor-default"
                                            onClick={() => setTab("account")}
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
                                            onClick={() => setTab("password")}
                                        >
                                            <Lock />
                                            <span>Password</span>
                                        </div>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>

                                <Separator className="my-2" />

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
                    </SidebarContent>
                </Sidebar>

                <div className="h-full w-full px-6 py-5">
                    {tab === "account" && user && <AccountTab user={user} />}
                    {tab === "password" && user && <PasswordTab user={user} />}
                </div>
            </SidebarProvider>
        </DialogContent>
    );
};
