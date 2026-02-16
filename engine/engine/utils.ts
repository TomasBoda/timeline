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
    export const getFlatAST = (expression: Expression) => {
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

    export const isCellConstant = (expression: Expression) => {
        const flatAST = getFlatAST(expression);
        const constantNodeTypes = [
            NodeType.BinaryExpression,
            NodeType.UnaryExpression,
            NodeType.RelationalExpression,
            NodeType.NumericLiteral,
            NodeType.BooleanLiteral,
            NodeType.StringLiteral,
        ];

        const isConstant = flatAST.every((node) =>
            constantNodeTypes.includes(node.type),
        );

        return isConstant;
    };

    export const getCellType = (expression: Expression) => {
        return isCellConstant(expression) ? "constant" : "stateful";
    };

    export const getCurrentExpression = (cellNode: GraphNode, step: number) => {
        if (step === 0) {
            return cellNode.defaultExpression ?? cellNode.primaryExpression;
        }

        return cellNode.primaryExpression;
    };
}
