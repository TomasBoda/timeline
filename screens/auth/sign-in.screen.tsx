"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getClientSupabase } from "@/utils/supabase/client";
import { useState } from "react";
import { toast } from "sonner";
import { AuthForm } from "./auth.form";
import { X } from "lucide-react";

export const SignInScreen = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const signIn = async () => {
        setLoading(true);

        const supabase = getClientSupabase();

        const signInResponse = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (signInResponse.error) {
            setLoading(false);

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
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </Field>

                <Field className="gap-2">
                    <FieldLabel htmlFor="password">Password</FieldLabel>

                    <Input
                        id="password"
                        type="password"
                        placeholder="Password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </Field>

                <Field className="mt-4">
                    <Button
                        type="submit"
                        onClick={signIn}
                        disabled={loading}
                        className="rounded-full"
                        size="lg"
                    >
                        {loading && <Spinner />}
                        Sign in
                    </Button>
                </Field>
            </FieldGroup>
        </AuthForm>
    );
};
