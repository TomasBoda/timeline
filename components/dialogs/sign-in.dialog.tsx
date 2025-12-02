import { Button } from "../ui/button";
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../ui/dialog";

interface SignInDialogProps {
    onClose: () => void;
}

export const SignInDialog = ({}: SignInDialogProps) => {
    return (
        <DialogContent className="max-h-[500px] w-[1000px] overflow-hidden">
            <DialogHeader>
                <DialogTitle>Sign in</DialogTitle>

                <DialogDescription>
                    Sign in to your account to have access to your projects.
                </DialogDescription>
            </DialogHeader>

            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline" className="rounded-full">
                        Not not
                    </Button>
                </DialogClose>

                <a href="/auth/sign-in">
                    <Button variant="default" className="rounded-full">
                        Sign in
                    </Button>
                </a>
            </DialogFooter>
        </DialogContent>
    );
};
