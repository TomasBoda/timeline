import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { FunctionName, FUNCTIONS } from "@/engine/functions";
import {
    BinaryExpression,
    BooleanLiteral,
    CallExpression,
    CellLiteral,
    CellRangeLiteral,
    Expression,
    NodeType,
    NumericLiteral,
    RelationalExpression,
    StringLiteral,
    UnaryExpression,
} from "../parser";
import {
    BooleanValue,
    CellLiteralValue,
    NumberValue,
    RangeValue,
    StringValue,
    Timelapse,
    Value,
    ValueType,
} from "./runtime.model";

export class Runtime {
    private timelapse: Timelapse;
    private step: number;
    private steps: number;

    private cellId: CellId;

    private inCallExpression: boolean = false;

    public run(
        cellId: CellId,
        expression: Expression,
        timelapse: Timelapse,
        step: number,
        steps: number,
    ): Value {
        this.cellId = cellId;

        this.timelapse = timelapse;
        this.step = step;
        this.steps = steps;

        return this.runFormula(expression);
    }

    public runFormula(expression: Expression): Value {
        return this.runExpression(expression);
    }

    public runExpression(expression: Expression): Value {
        switch (expression.type) {
            case NodeType.CellLiteral:
                return this.runCellLiteral(expression as CellLiteral);
            case NodeType.CellRangeLiteral:
                return this.runCellRangeLiteral(expression as CellRangeLiteral);
            case NodeType.NumericLiteral:
                return this.runNumericLiteral(expression as NumericLiteral);
            case NodeType.BooleanLiteral:
                return this.runBooleanLiteral(expression as BooleanLiteral);
            case NodeType.StringLiteral:
                return this.runStringLiteral(expression as StringLiteral);
            case NodeType.BinaryExpression:
                return this.runBinaryExpression(expression as BinaryExpression);
            case NodeType.UnaryExpression:
                return this.runUnaryExpression(expression as UnaryExpression);
            case NodeType.RelationalExpression:
                return this.runRelationalExpression(
                    expression as RelationalExpression,
                );
            case NodeType.CallExpression:
                return this.runCallExpression(expression as CallExpression);
            default:
                throw new Error(
                    `Unsupported expression '${NodeType[expression.type]}'`,
                );
        }
    }

    private runCellLiteral(expression: CellLiteral): Value {
        const ri = expression.row.index;
        const ci = expression.col.index;

        if (this.inCallExpression) {
            return {
                type: ValueType.CellLiteral,
                value: { ri, ci },
            } as CellLiteralValue;
        }

        const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
        const cellValue = this.getTimelapseValue(cellId);

        if (cellValue === undefined) {
            return this.createNumber(0);
        }

        return cellValue;
    }

    private runCellRangeLiteral(expression: CellRangeLiteral): Value {
        const { left, right } = expression;

        const values: Value[] = [];

        for (let ri = left.row.index; ri <= right.row.index; ri++) {
            for (let ci = left.col.index; ci <= right.col.index; ci++) {
                const value = this.runCellLiteral({
                    type: NodeType.CellLiteral,
                    row: { index: ri, fixed: false },
                    col: { index: ci, fixed: false },
                });

                values.push(value);
            }
        }

        return this.createRange(values);
    }

    private runNumericLiteral(expression: NumericLiteral): NumberValue {
        const { value } = expression;
        return this.createNumber(value);
    }

    private runBooleanLiteral(expression: BooleanLiteral): BooleanValue {
        const { value } = expression;
        return this.createBoolean(value);
    }

    private runStringLiteral(expression: StringLiteral): StringValue {
        const { value } = expression;
        return this.createString(value);
    }

    private runBinaryExpression(expression: BinaryExpression): NumberValue {
        const { left, right, operator } = expression;

        const leftValue = this.runExpression(left);
        const rightValue = this.runExpression(right);

        if (
            leftValue.type !== ValueType.Number ||
            rightValue.type !== ValueType.Number
        ) {
            throw new Error("LHS and RHS of binary expression must be numbers");
        }

        const leftNumber = leftValue as NumberValue;
        const rightNumber = rightValue as NumberValue;

        switch (operator) {
            case "+":
                return this.createNumber(leftNumber.value + rightNumber.value);
            case "-":
                return this.createNumber(leftNumber.value - rightNumber.value);
            case "*":
                return this.createNumber(leftNumber.value * rightNumber.value);
            case "/":
                return this.createNumber(leftNumber.value / rightNumber.value);
            case "%":
                return this.createNumber(leftNumber.value % rightNumber.value);
            default:
                throw new Error(`Unsupported binary operator '${operator}'`);
        }
    }

    private runUnaryExpression(
        expression: UnaryExpression,
    ): NumberValue | BooleanValue {
        const { value, operator } = expression;
        const result = this.runExpression(value);

        switch (operator) {
            case "!": {
                if (result.type !== ValueType.Boolean)
                    throw new Error("Expected boolean in unary expression");

                const booleanValue = result as BooleanValue;
                return this.createBoolean(!booleanValue.value);
            }
            case "-": {
                if (result.type !== ValueType.Number)
                    throw new Error("Expected number in unary expression");

                const numberValue = result as NumberValue;
                return this.createNumber(-numberValue.value);
            }
        }
    }

    private runRelationalExpression(
        expression: RelationalExpression,
    ): BooleanValue {
        const { left, right, operator } = expression;

        const leftValue = this.runExpression(left);
        const rightValue = this.runExpression(right);

        if (operator === "==" || operator === "!=") {
            if (leftValue.type !== rightValue.type) {
                switch (operator) {
                    case "==":
                        return this.createBoolean(false);
                    case "!=":
                        return this.createBoolean(true);
                    default:
                        throw new Error(
                            `Unsupported relational operator '${operator}'`,
                        );
                }
            }

            if (
                leftValue.type === ValueType.Number &&
                rightValue.type === ValueType.Number
            ) {
                const leftNumber = leftValue as NumberValue;
                const rightNumber = rightValue as NumberValue;

                switch (operator) {
                    case "==":
                        return this.createBoolean(
                            leftNumber.value === rightNumber.value,
                        );
                    case "!=":
                        return this.createBoolean(
                            leftNumber.value !== rightNumber.value,
                        );
                    default:
                        throw new Error(
                            `Unsupported relational operator '${operator}'`,
                        );
                }
            }

            if (
                leftValue.type === ValueType.Boolean &&
                rightValue.type === ValueType.Boolean
            ) {
                const leftBoolean = leftValue as BooleanValue;
                const rightBoolean = rightValue as BooleanValue;

                switch (operator) {
                    case "==":
                        return this.createBoolean(
                            leftBoolean.value === rightBoolean.value,
                        );
                    case "!=":
                        return this.createBoolean(
                            leftBoolean.value !== rightBoolean.value,
                        );
                    default:
                        throw new Error(
                            `Unsupported relational operator '${operator}'`,
                        );
                }
            }

            if (
                leftValue.type === ValueType.String &&
                rightValue.type === ValueType.String
            ) {
                const leftString = leftValue as StringValue;
                const rightString = rightValue as StringValue;

                switch (operator) {
                    case "==":
                        return this.createBoolean(
                            leftString.value === rightString.value,
                        );
                    case "!=":
                        return this.createBoolean(
                            leftString.value !== rightString.value,
                        );
                    default:
                        throw new Error(
                            `Unsupported relational operator '${operator}'`,
                        );
                }
            }

            throw new Error(
                `Unsupported relational expression operands '${leftValue.type} ${operator} ${rightValue.type}'`,
            );
        }

        if (
            leftValue.type !== ValueType.Number ||
            rightValue.type !== ValueType.Number
        ) {
            throw new Error(
                "LHS and RHS of relational expression must be numbers",
            );
        }

        const leftNumber = leftValue as NumberValue;
        const rightNumber = rightValue as NumberValue;

        switch (operator) {
            case "==":
                return this.createBoolean(
                    leftNumber.value === rightNumber.value,
                );
            case "!=":
                return this.createBoolean(
                    leftNumber.value !== rightNumber.value,
                );
            case ">":
                return this.createBoolean(leftNumber.value > rightNumber.value);
            case ">=":
                return this.createBoolean(
                    leftNumber.value >= rightNumber.value,
                );
            case "<":
                return this.createBoolean(leftNumber.value < rightNumber.value);
            case "<=":
                return this.createBoolean(
                    leftNumber.value <= rightNumber.value,
                );
            default:
                throw new Error(
                    `Unsupported relational operator '${operator}'`,
                );
        }
    }

    private runCallExpression(expression: CallExpression): Value {
        const { identifier, args: funcArgs } = expression;

        const func = FUNCTIONS[identifier as FunctionName];

        if (func === undefined) {
            throw new Error(`Unrecognized function '${identifier}'`);
        }

        if (identifier === "PREV" || identifier === "TIMERANGE") {
            this.inCallExpression = true;
        }

        const args = funcArgs.map((arg) => this.runExpression(arg));

        this.inCallExpression = false;

        return func({
            args,
            timelapse: this.timelapse,
            step: this.step,
            steps: this.steps,
        });
    }

    // timelapse utilities

    private getTimelapseValue(cellId: CellId) {
        const value = this.timelapse.get(cellId);

        if (value !== undefined) {
            return value[value.length - 1];
        }

        return undefined;
    }

    // runtime value factory utilities

    private createNumber(value: number): NumberValue {
        return { type: ValueType.Number, value };
    }

    private createBoolean(value: boolean): BooleanValue {
        return { type: ValueType.Boolean, value };
    }

    private createString(value: string): StringValue {
        return { type: ValueType.String, value };
    }

    private createCellLiteral(ri: number, ci: number): CellLiteralValue {
        return { type: ValueType.CellLiteral, value: { ri, ci } };
    }

    private createRange(values: Value[]): RangeValue {
        return { type: ValueType.Range, value: values };
    }
}
