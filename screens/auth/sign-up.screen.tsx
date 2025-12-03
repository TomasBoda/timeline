"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getClientSupabase } from "@/utils/supabase/client";
import { X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AuthForm } from "./auth.form";

export const SignUpScreen = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const signUp = async () => {
        setLoading(true);

        const supabase = getClientSupabase();

        const signUpResponse = await supabase.auth.signUp({
            email,
            password,
        });

        if (signUpResponse.error || !signUpResponse.data.user) {
            setLoading(false);

            toast.error("Error signing up", {
                style: { borderRadius: "1000px" },
                icon: <X className="size-4 text-[#d44e3d]" />,
            });

            return;
        }

        const response = await supabase
            .from("users")
            .insert({ id: signUpResponse.data.user.id, name, email });

        if (response.error) {
            setLoading(false);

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
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </Field>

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
                        onClick={signUp}
                        disabled={loading}
                        className="rounded-full"
                        size="lg"
                    >
                        {loading && <Spinner />}
                        Sign up
                    </Button>
                </Field>
            </FieldGroup>
        </AuthForm>
    );
};
