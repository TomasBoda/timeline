import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import {
    BinaryExpression,
    CallExpression,
    Expression,
    NodeType,
    RelationalExpression,
    UnaryExpression,
} from "../parser";
import { GraphNode } from "./graph";

export namespace EngineUtils {
    /**
     * Transforms a tree-structured AST into a flat array of the AST expressions
     * @param expression expression to transform
     * @returns flat array of the AST expressions
     */
    const getFlatAST = (expression: Expression) => {
        const queue: Expression[] = [expression];
        const nodes: Expression[] = [];

        while (queue.length > 0) {
            const expression = queue.shift();
            if (!expression) continue;

            nodes.push(expression);

            switch (expression.type) {
                case NodeType.BinaryExpression: {
                    const binaryExpression = expression as BinaryExpression;
                    queue.push(binaryExpression.left);
                    queue.push(binaryExpression.right);
                    break;
                }
                case NodeType.UnaryExpression: {
                    const unaryExpression = expression as UnaryExpression;
                    queue.push(unaryExpression.value);
                    break;
                }
                case NodeType.RelationalExpression: {
                    const relationalExpression =
                        expression as RelationalExpression;
                    queue.push(relationalExpression.left);
                    queue.push(relationalExpression.right);
                    break;
                }
                case NodeType.CallExpression: {
                    const callExpression = expression as CallExpression;
                    queue.push(...callExpression.args);
                    break;
                }
            }
        }

        return nodes;
    };

    /** Node types that are considered constant expressions */
    const constantNodeTypes = [
        NodeType.BinaryExpression,
        NodeType.UnaryExpression,
        NodeType.RelationalExpression,
        NodeType.NumericLiteral,
        NodeType.BooleanLiteral,
        NodeType.StringLiteral,
    ];

    /** Checks whether the given expression is a constant expression */
    export const isCellConstant = (expression: Expression) => {
        const flatAST = getFlatAST(expression);

        const isConstant = flatAST.every((node) =>
            constantNodeTypes.includes(node.type),
        );

        return isConstant;
    };

    /**
     * Returns the type of the given cell based on the expression
     * @param expression expression to check
     * @returns type of the cell (constant or stateful)
     */
    export const getCellType = (expression: Expression) => {
        return isCellConstant(expression) ? "constant" : "stateful";
    };

    /**
     * Retrieves the current expression for the given cell and step
     * @param cellNode cell node to get the expression for
     * @param step step to get the expression for
     * @returns current expression for the given cell and step
     */
    export const getCurrentExpression = (cellNode: GraphNode, step: number) => {
        const { defaultExpression, primaryExpression } = cellNode;

        if (step === 0) {
            return defaultExpression ?? primaryExpression;
        }

        return primaryExpression;
    };

    /**
     * Parses the given formula string into the default formula and primary formula
     * @param formula formula string to parse
     * @returns object containing default formula and primary formulas
     */
    export const getParsedFormula = (formula: string) => {
        const parsedFormula = SpreadsheetUtils.parseFormula(formula);
        const primaryFormula = parsedFormula.primary;
        const defaultFormula = parsedFormula.default;

        return { primaryFormula, defaultFormula };
    };
}
