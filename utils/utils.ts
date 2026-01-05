import { LANGUAGE_GRAMMAR } from "@/engine/language";
import "@/styles/syntax-highlighting.css";
import Prism from "prismjs";

Prism.languages.spreadsheet = LANGUAGE_GRAMMAR;

export namespace Utils {
    export const highlight = (formula: string) => {
        const highlighted = Prism.highlight(
            formula,
            Prism.languages.spreadsheet,
            "spreadsheet",
        );

        return highlighted;
    };
}
