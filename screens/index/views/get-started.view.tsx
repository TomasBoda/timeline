import { Logo } from "@/components/logo.component";
import { Button } from "@/components/ui/button";

export const GetStartedView = () => {
    return (
        <div className="w-screen p-10">
            <div className="bg-primary flex w-full flex-col items-center rounded-4xl p-20">
                <h3 className="text-primary-foreground text-center text-5xl leading-[120%] font-bold">
                    Get started now.
                </h3>

                <p className="text-primary-foreground/60 mt-5 mb-7 text-center text-xl leading-[160%] font-medium">
                    Ready to build multi-dimensional models directly
                    <br />
                    in the spreadsheet? Get started for free now.
                </p>

                <Button variant="secondary">Get started</Button>
            </div>
        </div>
    );
};
