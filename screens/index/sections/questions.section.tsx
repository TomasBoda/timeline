import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/utils/utils";
import { Utils } from "@/utils/utils";
import { ReactNode } from "react";
import { Badge } from "../components/badge.component";

export const Highlighted = ({
    className,
    code,
}: {
    className?: string;
    code: string;
}) => {
    return (
        <span
            className={cn("font-mono text-sm font-medium", className)}
            dangerouslySetInnerHTML={{ __html: Utils.highlight(code) }}
        />
    );
};

interface QuestionProps {
    value: string;
    question: ReactNode;
    answer: ReactNode;
}

const Question = ({ value, question, answer }: QuestionProps) => {
    return (
        <AccordionItem
            value={value}
            className="bg-primary/5 rounded-2xl border-none"
        >
            <AccordionTrigger className="text-md flex flex-row items-center px-5 py-5 md:text-base">
                {question}
            </AccordionTrigger>

            <AccordionContent className="px-5">
                <p className="text-primary/85 text-base">{answer}</p>
            </AccordionContent>
        </AccordionItem>
    );
};

export const QuestionsSection = () => {
    return (
        <div className="flex w-screen flex-col items-center">
            <div className="grid w-full max-w-[1400px] grid-cols-1 items-start gap-15 p-5 pt-15 pb-15 md:p-20 lg:grid-cols-[auto_1fr] lg:gap-40">
                <div className="flex w-full flex-col items-start">
                    <div className="mb-8">
                        <Badge variant="light" label="Learn more" />
                    </div>

                    <h2 className="text-4xl leading-[110%] font-medium tracking-tighter text-[#181818] md:text-5xl">
                        Frequently
                        <br />
                        Asked Questions
                    </h2>

                    <p className="text-primary/85 mt-4 text-lg">
                        We&apos;ve answered some of the
                        <br />
                        most frequently asked questions.
                    </p>
                </div>

                <div className="w-full">
                    <Accordion
                        type="single"
                        collapsible
                        className="flex flex-col gap-3"
                    >
                        <Question
                            value="item-1"
                            question="How is Timeline different from other spreadsheets?"
                            answer={
                                <>
                                    In Timeline, a single cell can hold multiple
                                    values, each representing its value at a
                                    specific time step. You can reference these
                                    values using a negative-index-based syntax.
                                    For instance, <Highlighted code="B2[-5]" />{" "}
                                    references the fifth previous value of cell{" "}
                                    <Highlighted code="B2" />.
                                </>
                            }
                        />

                        <Question
                            value="item-2"
                            question="Can I select a range of previous values?"
                            answer={
                                <>
                                    Yes, definitely. You can simply use two time
                                    indexes separated by a colon. For instance,{" "}
                                    <Highlighted code="B2[-5:-10]" /> references
                                    a range of previous values of cell{" "}
                                    <Highlighted code="B2" /> starting from the
                                    fifth previous value to the tenth previous
                                    value.
                                </>
                            }
                        />

                        <Question
                            value="item-3"
                            question="How to use time ranges in functions?"
                            answer={
                                <>
                                    Time ranges are equivalent to cell ranges in
                                    terms of usage. You can simply pass a time
                                    range as an argument to a function that
                                    normally works with cell ranges.
                                </>
                            }
                        />

                        <Question
                            value="item-4"
                            question="How do I create graph visualisations?"
                            answer={
                                <>
                                    Timeline offers a set of graph functions
                                    that you can use directly inside cell
                                    formulas to generate dynamic graphs. See the
                                    full list and usage of the supported graph
                                    functions on the{" "}
                                    <a
                                        href="/docs/visualisation/line-charts"
                                        className="cursor-default underline"
                                        target="_blank"
                                    >
                                        documentation
                                    </a>{" "}
                                    page .
                                </>
                            }
                        />

                        <Question
                            value="item-5"
                            question="Is it possible to use custom datasets?"
                            answer={
                                <>
                                    Yes, absolutely. You can import a local JSON
                                    dataset into your spreadsheet project and
                                    access it directly inside a cell using the{" "}
                                    <Highlighted code="DATASET" /> function.
                                </>
                            }
                        />
                    </Accordion>
                </div>
            </div>
        </div>
    );
};
