"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getClientSupabase } from "@/utils/supabase/client";
import { X } from "lucide-react";
import { toast } from "sonner";
import { AuthForm, useAuthForm } from "./auth.form";

export const SignUpScreen = () => {
    const auth = useAuthForm();

    const signUp = async () => {
        auth.loading.set(true);

        const supabase = getClientSupabase();

        const signUpResponse = await supabase.auth.signUp({
            email: auth.email.value.trim(),
            password: auth.password.value.trim(),
        });

        if (signUpResponse.error || !signUpResponse.data.user) {
            auth.loading.set(false);

            toast.error("Error signing up", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        const response = await supabase.from("users").insert({
            id: signUpResponse.data.user.id,
            name: auth.name.value.trim(),
            email: auth.email.value.trim(),
        });

        if (response.error) {
            auth.loading.set(false);

            toast.error("Error creating user", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        window.location.href = "/spreadsheet";
    };

    return (
        <AuthForm
            title="Create an account"
            subtitle={
                <>
                    Already have an account? <a href="/auth/sign-in">Sign in</a>
                </>
            }
        >
            <FieldGroup className="gap-3">
                <Field className="gap-2">
                    <FieldLabel htmlFor="name">Name</FieldLabel>

                    <Input
                        id="name"
                        type="text"
                        placeholder="Full name"
                        required
                        value={auth.name.value}
                        onChange={(e) => auth.name.set(e.target.value)}
                    />
                </Field>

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
                        onClick={signUp}
                        disabled={auth.loading.value}
                        className="rounded-full"
                        size="lg"
                    >
                        {auth.loading.value && <Spinner />}
                        Sign up
                    </Button>
                </Field>
            </FieldGroup>
        </AuthForm>
    );
};
