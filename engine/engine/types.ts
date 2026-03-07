import { Aliases } from "@/hooks/useAliases";
import { Lambdas } from "@/hooks/useLambdas";

/** Context for constructing a spreadsheet cell */
export type BuildContext = {
    /** Aliases in the spreadsheet */
    aliases?: Aliases;
    /** Lambdas in the spreadsheet */
    lambdas?: Lambdas;
};

/** Context for evaluating a spreadsheet cell */
export type RunContext = {
    /** Key press event */
    keyPress?: string;
    /** Key hold event */
    keyHold?: string;
};
