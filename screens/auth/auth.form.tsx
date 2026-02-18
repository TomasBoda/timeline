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
import { ChartNoAxesGantt } from "lucide-react";

import { ComponentProps, ReactNode, useState } from "react";

/**
 * Hook that manages the state of the authentication form
 * @returns authentication form state (name, email, password, loading state)
 */
const useAuthForm = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    return {
        name: { value: name, set: setName },
        email: { value: email, set: setEmail },
        password: { value: password, set: setPassword },
        loading: { value: loading, set: setLoading },
    };
};

interface AuthContainer {
    children: ReactNode;
}

const AuthContainer = ({ children }: AuthContainer) => {
    return <FieldGroup className="gap-3">{children}</FieldGroup>;
};

interface AuthInputProps {
    value?: string;
    onChange?: (value: string) => void;
    type?: ComponentProps<"input">["type"];
    placeholder?: string;
    label: string;
    id: string;
    required?: boolean;
}

const AuthInput = ({
    value = "",
    onChange,
    type = "text",
    placeholder,
    label,
    id,
    required = false,
}: AuthInputProps) => {
    return (
        <Field className="gap-2">
            <FieldLabel htmlFor={id}>{label}</FieldLabel>

            <Input
                id={id}
                type={type}
                placeholder={placeholder}
                required={required}
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
            />
        </Field>
    );
};

interface AuthButtonProps {
    onClick?: () => void;
    disabled?: boolean;
    loading?: boolean;
    children: ReactNode;
}

const AuthButton = ({
    onClick,
    disabled,
    loading,
    children,
}: AuthButtonProps) => {
    return (
        <Field className="mt-4">
            <Button
                type="submit"
                onClick={onClick}
                disabled={disabled}
                className="rounded-full"
                size="lg"
            >
                {loading && <Spinner />}
                {children}
            </Button>
        </Field>
    );
};

interface AuthFormProps {
    title: ReactNode;
    subtitle: ReactNode;
    children?: ReactNode;
}

/**
 * Component that renders the authentication form
 * @param title title of the auth form
 * @param subtitle subtitle of the auth form
 */
const AuthForm = ({ title, subtitle, children }: AuthFormProps) => {
    return (
        <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-6">
                    <form className="flex flex-col gap-3">
                        <div className="mb-4 flex flex-col items-center gap-2 text-center">
                            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                            <a href="/" className="mb-4 cursor-default">
                                <div className="flex h-8 w-8 flex-col items-center justify-center rounded-lg bg-(--selection-border)">
                                    <ChartNoAxesGantt
                                        className="text-primary size-4.5"
                                        strokeWidth={2}
                                        color="white"
                                        fill="var(--selection-bg)"
                                    />
                                </div>
                            </a>

                            <h1 className="text-3xl font-medium">{title}</h1>

                            <FieldDescription className="text-primary/65 text-sm font-normal">
                                {subtitle}
                            </FieldDescription>
                        </div>

                        {children}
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

export const Auth = {
    Form: AuthForm,
    Container: AuthContainer,
    Input: AuthInput,
    Button: AuthButton,
    useForm: useAuthForm,
};
