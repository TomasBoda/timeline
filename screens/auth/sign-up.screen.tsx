"use client";

import { Button } from "@/components/ui/button";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getClientSupabase } from "@/utils/supabase/client";
import { ChartNoAxesGantt } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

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

        if (signUpResponse.error) {
            setLoading(false);
            toast.error("Error signing up");
            return;
        }

        const response = await supabase
            .from("users")
            .insert({ id: signUpResponse.data.user.id, name, email });

        if (response.error) {
            setLoading(false);
            toast.error("Error creating user");
            return;
        }

        window.location.href = "/spreadsheet";
    };

    return (
        <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-6">
                    <form>
                        <FieldGroup className="gap-3">
                            <div className="mb-4 flex flex-col items-center gap-2 text-center">
                                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                                <a href="/" className="cursor-default">
                                    <ChartNoAxesGantt
                                        className="text-primary mb-3 size-8"
                                        strokeWidth={2}
                                        color="var(--selection-border)"
                                        fill="var(--selection-bg)"
                                    />
                                </a>

                                <h1 className="text-3xl font-medium">
                                    Create an account
                                </h1>

                                <FieldDescription className="text-primary/65 text-sm font-normal">
                                    Already have an account?{" "}
                                    <a href="/auth/sign-in">Sign in</a>
                                </FieldDescription>
                            </div>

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
                                <FieldLabel htmlFor="password">
                                    Password
                                </FieldLabel>

                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Password"
                                    required
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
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
                    </form>

                    <FieldDescription className="text-primary/65 px-6 text-center text-sm font-normal">
                        By clicking continue, you agree to our
                        <br />
                        <a href="/terms-of-use">Terms of Use</a> and{" "}
                        <a href="/privacy-policy">Privacy Policy</a>.
                    </FieldDescription>
                </div>
            </div>
        </div>
    );
};
