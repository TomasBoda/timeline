"use client";

import { Api } from "@/api/api";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { MessageType, useMessage } from "@/hooks/useMessage";
import { AuthForm, useAuthForm } from "./auth.form";

export const SignInScreen = () => {
    const auth = useAuthForm();
    const message = useMessage();

    const signIn = async () => {
        const email = auth.email.value.trim();
        const password = auth.password.value.trim();

        if (email === "") {
            message.show(MessageType.Error, "E-mail cannot be empty");
            return;
        }

        if (password === "") {
            message.show(MessageType.Error, "Password cannot be empty");
            return;
        }

        auth.loading.set(true);

        const response = await Api.Auth.signIn({ email, password });

        if (response.error) {
            auth.loading.set(false);
            message.show(MessageType.Error, response.error);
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
