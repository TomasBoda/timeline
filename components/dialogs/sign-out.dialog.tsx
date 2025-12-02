import { getClientSupabase } from "@/utils/supabase/client";
import { useState } from "react";
import { Button } from "../ui/button";
import {
    DialogClose,
    DialogContent,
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
