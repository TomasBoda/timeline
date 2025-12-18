"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getClientSupabase } from "@/utils/supabase/client";
import { X } from "lucide-react";
import { toast } from "sonner";
import { AuthForm, useAuthForm } from "./auth.form";

export const SignInScreen = () => {
    const auth = useAuthForm();

    const signIn = async () => {
        auth.loading.set(true);

        const supabase = getClientSupabase();

        const signInResponse = await supabase.auth.signInWithPassword({
            email: auth.email.value.trim(),
            password: auth.password.value.trim(),
        });

        if (signInResponse.error) {
            auth.loading.set(false);

            toast.error("Error signing in", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        window.location.href = "/spreadsheet";
    };

    return (
        <AuthForm
            title="Welcome back"
            subtitle={
                <>
                    Don&apos;t have an account?{" "}
                    <a href="/auth/sign-up">Sign up</a>
                </>
            }
        >
            <FieldGroup className="gap-3">
                <Field className="gap-2">
                    <FieldLabel htmlFor="email">Email</FieldLabel>

                    <Input
                        id="email"
                        type="email"
                        placeholder="E-mail"
                        required
                        value={auth.email.value}
                        onChange={(e) => auth.email.set(e.target.value)}
                    />
                </Field>

                <Field className="gap-2">
                    <FieldLabel htmlFor="password">Password</FieldLabel>

                    <Input
                        id="password"
                        type="password"
                        placeholder="Password"
                        required
                        value={auth.password.value}
                        onChange={(e) => auth.password.set(e.target.value)}
                    />
                </Field>

                <Field className="mt-4">
                    <Button
                        type="submit"
                        onClick={signIn}
                        disabled={auth.loading.value}
                        className="rounded-full"
                        size="lg"
                    >
                        {auth.loading.value && <Spinner />}
                        Sign in
                    </Button>
                </Field>
            </FieldGroup>
        </AuthForm>
    );
};
