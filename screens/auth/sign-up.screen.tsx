"use client";

import { ClientApi } from "@/api/api.client";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import { Auth } from "./auth.form";

export const SignUpScreen = () => {
    const auth = Auth.useForm();
    const message = useMessage();

    const signUp = async () => {
        const name = auth.name.value.trim();
        const email = auth.email.value.trim();
        const password = auth.password.value.trim();

        if (name === "") {
            message.show(MessageType.Error, "Name cannot be empty");
            return;
        }

        if (email === "") {
            message.show(MessageType.Error, "E-mail cannot be empty");
            return;
        }

        if (password === "") {
            message.show(MessageType.Error, "Password cannot be empty");
            return;
        }

        auth.loading.set(true);

        const response = await ClientApi.Auth.signUp({ name, email, password });

        if (response.error) {
            auth.loading.set(false);
            message.show(MessageType.Error, response.error);
            return;
        }

        window.location.href = "/spreadsheet";
    };

    return (
        <Auth.Form
            title="Create an account"
            subtitle={
                <>
                    Already have an account? <a href="/auth/sign-in">Sign in</a>
                </>
            }
        >
            <Auth.Container>
                <Auth.Input
                    type="text"
                    value={auth.name.value}
                    onChange={auth.name.set}
                    placeholder="Full name"
                    label="Name"
                    id="name"
                    required
                />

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
                    onClick={signUp}
                    disabled={auth.loading.value}
                    loading={auth.loading.value}
                >
                    Sign up
                </Auth.Button>
            </Auth.Container>
        </Auth.Form>
    );
};
