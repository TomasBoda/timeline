import { ClientApi } from "@/api/api.client";
import { Button } from "@/components/ui/button";
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { MessageType, useMessage } from "@/hooks/general/useMessage";
import { useState } from "react";

export const SignOutDialog = () => {
    const message = useMessage();

    const [loading, setLoading] = useState(false);

    const signOut = async () => {
        setLoading(true);

        const response = await ClientApi.Auth.signOut();

        if (response.error) {
            setLoading(false);
            message.show(MessageType.Error, response.error);
            return;
        }

        window.location.href = "/auth/sign-in";
    };

    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle>Sign out</DialogTitle>

                <DialogDescription>
                    Do you really want to sign out?
                </DialogDescription>
            </DialogHeader>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" className="rounded-full">
                        Cancel
                    </Button>
                </DialogClose>

                <Button
                    onClick={signOut}
                    disabled={loading}
                    className="rounded-full"
                >
                    {loading && <Spinner />}
                    Sign out
                </Button>
            </DialogFooter>
        </DialogContent>
    );
};
