import { Aliases } from "@/hooks/useAliases";
import { Lambdas } from "@/hooks/useLambdas";

export type BuildContext = {
    aliases?: Aliases;
    lambdas?: Lambdas;
};

export type RunContext = {
    keyPress?: string;
    keyHold?: string;
};
