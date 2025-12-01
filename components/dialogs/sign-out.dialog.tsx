import { getClientSupabase } from "@/utils/supabase/client";
import { useState } from "react";
import { Button } from "../ui/button";
import {
    DialogClose,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";
import { Spinner } from "../ui/spinner";

interface SignOutDialogProps {
    onClose: () => void;
}

export const SignOutDialog = ({}: SignOutDialogProps) => {
    const [loading, setLoading] = useState(false);

    const signOut = async () => {
        setLoading(true);
        const supabase = getClientSupabase();
        await supabase.auth.signOut();
        window.location.href = "/auth/sign-in";
    };

    return (
        <>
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
        </>
    );
};
