export namespace LexerUtils {
    /** Checks whether the given character is an alphabetic character */
    export const isAlpha = (value: string): boolean => {
        const code = value.charCodeAt(0);
        const isLowerCaseAlpha = code >= 97 && code <= 122;
        const isUpperCaseAlpha = code >= 65 && code <= 90;
        return isLowerCaseAlpha || isUpperCaseAlpha;
    };

    /** Checks whether the given character is a number */
    export const isNumber = (value: string): boolean => {
        const symbol = value.charCodeAt(0);

        const bounds = {
            lower: "0".charCodeAt(0),
            upper: "9".charCodeAt(0),
        };

        return symbol >= bounds.lower && symbol <= bounds.upper;
    };

    /** Checks whether the given character is a skippable character */
    export const isSkippable = (value: string): boolean => {
        return value === " ";
    };
}
