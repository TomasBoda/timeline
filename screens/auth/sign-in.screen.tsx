"use client";

import { ClientApi } from "@/api/api.client";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import { Auth } from "./auth.form";

export const SignInScreen = () => {
    const auth = Auth.useForm();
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

        const response = await ClientApi.Auth.signIn({ email, password });

        if (response.error) {
            auth.loading.set(false);
            message.show(MessageType.Error, response.error);
            return;
        }

        window.location.href = "/spreadsheet";
    };

    return (
        <Auth.Form
            title="Welcome back"
            subtitle={
                <>
                    Don&apos;t have an account?{" "}
                    <a href="/auth/sign-up">Sign up</a>
                </>
            }
        >
            <Auth.Container>
                <Auth.Input
                    type="email"
                    value={auth.email.value}
                    onChange={auth.email.set}
                    placeholder="E-mail"
                    label="E-mail"
                    id="email"
                    required
                />

                <Auth.Input
                    type="password"
                    value={auth.password.value}
                    onChange={auth.password.set}
                    placeholder="Password"
                    label="Password"
                    id="password"
                    required
                />

                <Auth.Button
                    onClick={signIn}
                    disabled={auth.loading.value}
                    loading={auth.loading.value}
                >
                    Sign in
                </Auth.Button>
            </Auth.Container>
        </Auth.Form>
    );
};
