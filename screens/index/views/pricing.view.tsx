import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export const PricingView = () => {
    return (
        <div className="bg-sidebar flex w-screen flex-col items-center border-y px-25 py-20">
            <div className="grid w-full max-w-[1500px] grid-cols-2">
                <div className="flex w-full flex-col items-start">
                    <h3 className="text-5xl leading-[110%] font-medium">
                        Start for free,
                        <br />
                        upgrade as you grow.
                    </h3>

                    <p className="text-primary/65 mt-5 text-xl leading-[140%] font-normal">
                        Try out the free plan and upgrade as you grow.
                    </p>

                    <Button
                        variant="default"
                        size="lg"
                        className="mt-8 rounded-full"
                    >
                        Get started
                    </Button>
                </div>

                <div className="flex w-full flex-col items-start gap-5">
                    <div className="aspect-[5] w-full cursor-default rounded-xl border bg-white px-6 py-5">
                        <h4 className="text-xl font-semibold">Free Plan</h4>

                        <p className="text-primary/65 text-md mt-1 leading-[140%] font-normal">
                            All essential features to build your first
                            multi-dimensional model.
                        </p>

                        <div className="mt-3 flex flex-row items-center gap-2">
                            <Badge className="text-primary border-primary/10 bg-muted">
                                <Check color="var(--success-text)" />3 Cloud
                                Projects
                            </Badge>
                        </div>
                    </div>

                    <div className="aspect-[5] w-full cursor-default rounded-xl border border-(--selection-border) bg-(--selection-bg) px-6 py-5">
                        <h4 className="text-primary flex flex-row items-center justify-between gap-2 text-xl font-semibold">
                            Pro Plan
                            <Badge className="mb-2 border-(--selection-border) bg-(--selection-bg) text-(--selection-border)">
                                Recommended
                            </Badge>
                        </h4>

                        <p className="text-primary/65 text-md mt-1 leading-[140%] font-normal">
                            All essential features to build your first
                            multi-dimensional model.
                        </p>

                        <div className="mt-3 flex flex-row items-center gap-2">
                            <Badge className="text-primary border-primary/10 bg-muted">
                                <Check color="var(--success-text)" />
                                20 Cloud Projects
                            </Badge>

                            <Badge className="text-primary border-primary/10 bg-muted">
                                <Check color="var(--success-text)" />
                                Graph Visualisation
                            </Badge>
                        </div>

                        <Button variant="default" className="mt-5 rounded-full">
                            Get started
                        </Button>
                    </div>

                    <div className="aspect-[5] w-full cursor-default rounded-xl border bg-white px-6 py-5">
                        <h4 className="text-xl font-semibold">Premium Plan</h4>

                        <p className="text-primary/65 text-md mt-1 leading-[140%] font-normal">
                            All essential features to build your first
                            multi-dimensional model.
                        </p>

                        <div className="mt-3 flex flex-row items-center gap-2">
                            <Badge className="text-primary border-primary/10 bg-muted">
                                <Check color="var(--success-text)" />
                                Unlimited Cloud Projects
                            </Badge>

                            <Badge className="text-primary border-primary/10 bg-muted">
                                <Check color="var(--success-text)" />
                                Microsoft Excel Integration
                            </Badge>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
