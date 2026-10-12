import { DEFAULT_SHEET } from "@/core/constants";
import { CellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import { BOOLEAN_FALSE, BOOLEAN_TRUE } from "../constants";
import {
    BinaryExpression,
    BooleanLiteral,
    CallExpression,
    CellLiteral,
    CellRangeLiteral,
    CellReference,
    Expression,
    Identifier,
    NodeType,
    NullLiteral,
    NumericLiteral,
    RelationalExpression,
    StringLiteral,
    TimeReference,
    UnaryExpression,
} from "./parser.model";

export namespace ParserUtils {
    /**
     * Retrieves the precedence of the given operator
     * @param operator operator to get the precedence of
     */
    const getOperatorPrecedence = (operator: string): number => {
        if (["*", "/", "%"].includes(operator)) {
            return 3;
        }
        if (["+", "-"].includes(operator)) {
            return 2;
        }
        if (["==", "!=", ">", ">=", "<", "<="].includes(operator)) {
            return 1;
        }
        return 0;
    };

    const needsParentheses = (
        parentOperator: string,
        childExpression: Expression,
        isRightChild: boolean,
    ): boolean => {
        if (childExpression.type !== NodeType.BinaryExpression) {
            return false;
        }

        const childBinary = childExpression as BinaryExpression;
        const parentPrecedence = getOperatorPrecedence(parentOperator);
        const childPrecedence = getOperatorPrecedence(childBinary.operator);

        if (childPrecedence < parentPrecedence) {
            return true;
        }
        if (childPrecedence === parentPrecedence) {
            return isRightChild;
        }

        return false;
    };

    /**
     * Converts the given time reference to a string (e.g. [-1], [-1:-5], [:-5])
     * @param time time reference to convert
     * @returns string representation of the time reference
     */
    const timeReferenceToString = (time?: TimeReference) => {
        if (!time || (!time.start && !time.end)) return "";

        let text = "[";
        if (time.start) text += expressionToString(time.start);
        if (time.end) text += ":" + expressionToString(time.end);
        text += "]";

        return text;
    };

    /**
     * Converts the given expression to a string
     * @param expression expression to convert to a string
     * @returns string representation of the expression
     */
    export const expressionToString = (expression: Expression) => {
        let text = "";

        switch (expression.type) {
            case NodeType.Identifier: {
                const identifier = expression as Identifier;
                text += identifier.value;
                break;
            }
            case NodeType.CellLiteral: {
                const cellLiteral = expression as CellLiteral;
                text += SpreadsheetUtils.formatSheetPrefix(
                    cellLiteral.value.sheet,
                );
                text += cellLiteral.value.id;
                text += timeReferenceToString(cellLiteral.time);
                break;
            }
            case NodeType.CellRangeLiteral: {
                const cellRangeLiteral = expression as CellRangeLiteral;
                text += SpreadsheetUtils.formatSheetPrefix(
                    cellRangeLiteral.left.sheet,
                );
                text +=
                    cellRangeLiteral.left.id + ":" + cellRangeLiteral.right.id;
                text += timeReferenceToString(cellRangeLiteral.time);
                break;
            }
            case NodeType.NumericLiteral: {
                const numericLiteral = expression as NumericLiteral;
                text += numericLiteral.value;
                break;
            }
            case NodeType.BooleanLiteral: {
                const booleanLiteral = expression as BooleanLiteral;
                text += booleanLiteral.value ? BOOLEAN_TRUE : BOOLEAN_FALSE;
                break;
            }
            case NodeType.StringLiteral: {
                const stringLiteral = expression as StringLiteral;
                text += stringLiteral.value;
                break;
            }
            case NodeType.NullLiteral: {
                const nullLiteral = expression as NullLiteral;
                text += nullLiteral.value;
                break;
            }
            case NodeType.BinaryExpression: {
                const binaryExpression = expression as BinaryExpression;

                const leftNeedsParens = needsParentheses(
                    binaryExpression.operator,
                    binaryExpression.left,
                    false,
                );

                const rightNeedsParens = needsParentheses(
                    binaryExpression.operator,
                    binaryExpression.right,
                    true,
                );

                if (leftNeedsParens) text += "(";
                text += expressionToString(binaryExpression.left);
                if (leftNeedsParens) text += ")";

                text += binaryExpression.operator;

                if (rightNeedsParens) text += "(";
                text += expressionToString(binaryExpression.right);
                if (rightNeedsParens) text += ")";

                break;
            }
            case NodeType.UnaryExpression: {
                const unaryExpression = expression as UnaryExpression;
                text += unaryExpression.operator;
                text += expressionToString(unaryExpression.value);
                break;
            }
            case NodeType.RelationalExpression: {
                const relationalExpression = expression as RelationalExpression;
                text += expressionToString(relationalExpression.left);
                text += relationalExpression.operator;
                text += expressionToString(relationalExpression.right);
                break;
            }
            case NodeType.CallExpression: {
                const callExpression = expression as CallExpression;
                text += callExpression.identifier;
                text += "(";
                text += callExpression.args.map(expressionToString).join(", ");
                text += ")";
                break;
            }
        }

        return text;
    };

    /**
     * Creates an identifier expression
     * @param value value of the identifier
     * @returns identifier expression
     */
    export const createIdentifier = (value: string): Identifier => {
        return {
            type: NodeType.Identifier,
            value,
        };
    };

    /**
     * Creates a cell reference expression
     * @param id id of the cell
     * @param sheet name of the sheet the cell belongs to
     * @returns cell reference expression
     */
    export const createCellReference = (
        id: CellId,
        sheet: string = DEFAULT_SHEET,
    ): CellReference => {
        const coords = SpreadsheetUtils.parseCellLiteral(id);

        if (!coords) {
            throw new Error(`Invalid cell reference '${id}'`);
        }

        const cellId = SpreadsheetUtils.cellCoordsToId(coords);

        return { id: cellId, sheet, coords };
    };

    /**
     * Creates a time reference expression
     * @param start start expression
     * @param end end expression
     * @returns time reference expression
     */
    export const createTimeReference = (
        start?: Expression,
        end?: Expression,
    ): TimeReference => {
        return { start, end };
    };

    /**
     * Creates a cell literal expression
     * @param value value of the cell
     * @param time time reference
     * @returns cell literal expression
     */
    export const createCellLiteral = (
        value: CellReference,
        time?: TimeReference,
    ): CellLiteral => {
        return {
            type: NodeType.CellLiteral,
            value,
            time,
        };
    };

    /**
     * Creates a cell range literal expression
     * @param left left cell reference
     * @param right right cell reference
     * @param time time reference
     * @returns cell range literal expression
     */
    export const createCellRangeLiteral = (
        left: CellReference,
        right: CellReference,
        time?: TimeReference,
    ): CellRangeLiteral => {
        if (left.sheet !== right.sheet) {
            throw new Error("Cell range must be within a single sheet");
        }

        if (
            left.coords.ri > right.coords.ri ||
            left.coords.ci > right.coords.ci
        ) {
            throw new Error("Invalid order of cells in cell range");
        }

        return {
            type: NodeType.CellRangeLiteral,
            left,
            right,
            time,
        };
    };

    /**
     * Creates a numeric literal expression
     * @param value value of the numeric literal
     * @returns numeric literal expression
     */
    export const createNumericLiteral = (value: number): NumericLiteral => {
        return {
            type: NodeType.NumericLiteral,
            value,
        };
    };

    /**
     * Creates a boolean literal expression
     * @param value value of the boolean literal
     * @returns boolean literal expression
     */
    export const createBooleanLiteral = (value: boolean): BooleanLiteral => {
        return {
            type: NodeType.BooleanLiteral,
            value,
        };
    };

    /**
     * Creates a string literal expression
     * @param value value of the string literal
     * @returns string literal expression
     */
    export const createStringLiteral = (value: string): StringLiteral => {
        return {
            type: NodeType.StringLiteral,
            value,
        };
    };

    /**
     * Creates a null literal expression
     * @returns null literal expression
     */
    export const createNullLiteral = (): NullLiteral => {
        return {
            type: NodeType.NullLiteral,
            value: null,
        };
    };

    /**
     * Creates a binary expression
     * @param left left expression
     * @param right right expression
     * @param operator operator of the binary expression
     * @returns binary expression
     */
    export const createBinaryExpression = (
        left: Expression,
        right: Expression,
        operator: string,
    ): BinaryExpression => {
        return {
            type: NodeType.BinaryExpression,
            left,
            right,
            operator,
        };
    };

    /**
     * Creates a unary expression
     * @param value value of the unary expression
     * @param operator operator of the unary expression
     * @returns unary expression
     */
    export const createUnaryExpression = (
        value: Expression,
        operator: string,
    ): UnaryExpression => {
        return {
            type: NodeType.UnaryExpression,
            value,
            operator,
        };
    };

    /**
     * Creates a relational expression
     * @param left left expression
     * @param right right expression
     * @param operator operator of the relational expression
     * @returns relational expression
     */
    export const createRelationalExpression = (
        left: Expression,
        right: Expression,
        operator: string,
    ): RelationalExpression => {
        return {
            type: NodeType.RelationalExpression,
            left,
            right,
            operator,
        };
    };

    /**
     * Creates a call expression
     * @param identifier identifier of the call expression
     * @param args arguments of the call expression
     * @returns call expression
     */
    export const createCallExpression = (
        identifier: string,
        args: Expression[],
    ): CallExpression => {
        return {
            type: NodeType.CallExpression,
            identifier,
            args,
        };
    };
}
