import { BOOLEAN_FALSE, BOOLEAN_TRUE } from "../constants";
import {
    BinaryExpression,
    BooleanLiteral,
    CallExpression,
    CellLiteral,
    CellRangeLiteral,
    Expression,
    Identifier,
    NodeType,
    NullLiteral,
    NumericLiteral,
    RelationalExpression,
    StringLiteral,
    UnaryExpression,
} from "./parser.model";

export namespace ParserUtils {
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
                text += cellLiteral.value.id;

                if (!cellLiteral.time || !cellLiteral.time.start) {
                    break;
                }

                text += "[";
                text += expressionToString(cellLiteral.time.start);

                if (!cellLiteral.time.end) {
                    break;
                }

                text += ":";
                text += expressionToString(cellLiteral.time.end);
                text += "]";

                break;
            }
            case NodeType.CellRangeLiteral: {
                const cellRangeLiteral = expression as CellRangeLiteral;
                text +=
                    cellRangeLiteral.left.id + ":" + cellRangeLiteral.right.id;

                if (!cellRangeLiteral.time || !cellRangeLiteral.time.start) {
                    break;
                }

                text += "[";
                text += expressionToString(cellRangeLiteral.time.start);

                if (!cellRangeLiteral.time.end) {
                    break;
                }

                text += ":";
                text += expressionToString(cellRangeLiteral.time.end);
                text += "]";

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
}
