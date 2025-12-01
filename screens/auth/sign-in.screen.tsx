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
            toast.error("Error signing in");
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
                                    Welcome back
                                </h1>

                                <FieldDescription className="text-primary/65 text-sm font-normal">
                                    Don&apos;t have an account?{" "}
                                    <a href="/auth/sign-up">Sign up</a>
                                </FieldDescription>
                            </div>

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
