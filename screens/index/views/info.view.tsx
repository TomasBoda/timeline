import { Button } from "@/components/ui/button";

export const InfoView = () => {
    return (
        <div className="flex w-screen flex-col items-start">
            <div className="grid w-full grid-cols-2 items-center gap-10 p-20">
                <div className="w-full">
                    <h3 className="text-5xl leading-[110%] font-bold">
                        Spreadsheet at heart,
                        <br />
                        supercharged with time.
                    </h3>

                    <p className="text-primary mt-5 text-xl leading-[140%] font-medium">
                        Built for Excel users at the very core, it simplifies
                        the
                        <br />
                        process of building multi-dimensional models.
                    </p>

                    <Button
                        variant="default"
                        size="lg"
                        className="mt-8 rounded-full"
                    >
                        Get started
                    </Button>
                </div>

                <div className="w-full">
                    <div className="bg-muted w-full rounded-3xl border p-10">
                        <img
                            src="/assets/01.png"
                            className="w-full rounded-2xl border"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
