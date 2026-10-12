import { Aliases } from "@/hooks/spreadsheet/useAliases";
import { Lambdas } from "@/hooks/spreadsheet/useLambdas";

/** Context for constructing a spreadsheet cell */
export type BuildContext = {
    /** Aliases in the spreadsheet */
    aliases?: Aliases;
    /** Lambdas in the spreadsheet */
    lambdas?: Lambdas;
    /** Sheets in the spreadsheet (sheet references are validated against them if provided) */
    sheets?: string[];
};

/** Context for evaluating a spreadsheet cell */
export type RunContext = {
    /** Key press event */
    keyPress?: string;
    /** Key hold event */
    keyHold?: string;
};
