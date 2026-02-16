import { FunctionName, FUNCTIONS } from "@/engine/functions";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import { GRAPH } from "../engine/graph";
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
    NullValue,
    NumberValue,
    RangeValue,
    StringValue,
    Value,
    ValueType,
} from "../runtime/runtime.model";

export type DataContext = Map<CellId, Value[]>;

export class Runtime {
    private step: number = 0;
    private dataContext: DataContext = new Map();
    private keyPress?: string;
    private keyHold?: string;

    public run(
        expression: Expression,
        step: number,
        dataContext: DataContext,
        keyPress?: string,
        keyHold?: string,
    ): Value {
        this.step = step;
        this.dataContext = dataContext;
        this.keyPress = keyPress;
        this.keyHold = keyHold;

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
            case NodeType.NullLiteral:
                return this.runNullLiteral();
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
        if (!!expression.time) {
            const startValue = expression.time.start
                ? this.runExpression(expression.time.start)
                : this.createNumber(0);

            if (startValue.type !== ValueType.Number) {
                throw new Error("Start of time range must be a number");
            }

            const startNumber = startValue as NumberValue;

            if (startNumber.value > (!!expression.time.start ? -1 : 0)) {
                throw new Error("Start of time range must be negative");
            }

            if (!!expression.time.end) {
                const endValue = this.runExpression(expression.time.end);

                if (endValue.type !== ValueType.Number) {
                    throw new Error("End of time range must be a number");
                }

                const endNumber = endValue as NumberValue;

                if (endNumber.value >= 0) {
                    throw new Error("End of time range must be negative");
                }

                if (endNumber.value >= startNumber.value) {
                    throw new Error(
                        "End of time range must be less than start of time range",
                    );
                }

                const values: Value[] = [];

                for (
                    let step = endNumber.value;
                    step <= startNumber.value;
                    step++
                ) {
                    const value = this.getTimelapseValue(
                        expression.value.id,
                        this.step + step,
                    );

                    if (value) values.push(value);
                }

                return this.createRange(values);
            }

            const value = this.getTimelapseValue(
                expression.value.id,
                this.step + startNumber.value,
            );

            return value ?? this.createNumber(0);
        }

        const value = this.getTimelapseValue(expression.value.id, this.step);
        return value ?? this.createNumber(0);
    }

    private runCellRangeLiteral(expression: CellRangeLiteral): Value {
        if (!!expression.time) {
            const startValue = expression.time.start
                ? this.runExpression(expression.time.start)
                : this.createNumber(0);

            if (startValue.type !== ValueType.Number) {
                throw new Error("Start of time range must be a number");
            }

            const startNumber = startValue as NumberValue;

            if (startNumber.value > (!!expression.time.start ? -1 : 0)) {
                throw new Error("Start of time range must be negative");
            }

            if (!!expression.time.end) {
                const endValue = this.runExpression(expression.time.end);

                if (endValue.type !== ValueType.Number) {
                    throw new Error("End of time range must be a number");
                }

                const endNumber = endValue as NumberValue;

                if (endNumber.value >= 0) {
                    throw new Error("End of time range must be negative");
                }

                if (endNumber.value >= startNumber.value) {
                    throw new Error(
                        "End of time range must be less than start of time range",
                    );
                }

                const values: Value[] = [];

                for (
                    let step = endNumber.value;
                    step <= startNumber.value;
                    step++
                ) {
                    this.forEachInRange(expression, (ri, ci) => {
                        const cellId = SpreadsheetUtils.cellCoordsToId({
                            ri,
                            ci,
                        });
                        const value = this.getTimelapseValue(
                            cellId,
                            this.step + step,
                        );

                        if (value) values.push(value);
                    });
                }

                return this.createRange(values);
            }

            const values: Value[] = [];

            this.forEachInRange(expression, (ri, ci) => {
                const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
                const value = this.getTimelapseValue(
                    cellId,
                    this.step + startNumber.value,
                );

                if (value) values.push(value);
            });

            return this.createRange(values);
        }

        const values: Value[] = [];

        this.forEachInRange(expression, (ri, ci) => {
            const cellId = SpreadsheetUtils.cellCoordsToId({ ri, ci });
            const value = this.getTimelapseValue(cellId, this.step);

            if (value) values.push(value);
        });

        return this.createRange(values);
    }

    private forEachInRange(
        expression: CellRangeLiteral,
        callback: (ri: number, ci: number) => void,
    ) {
        const { left, right } = expression;
        for (let ri = left.coords.ri; ri <= right.coords.ri; ri++) {
            for (let ci = left.coords.ci; ci <= right.coords.ci; ci++) {
                callback(ri, ci);
            }
        }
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

    private runNullLiteral(): NullValue {
        return this.createNull();
    }

    private runBinaryExpression(expression: BinaryExpression): NumberValue {
        const { left, right, operator } = expression;

        let leftValue = this.runExpression(left);
        let rightValue = this.runExpression(right);

        if (
            leftValue.type === ValueType.Null ||
            leftValue.type === ValueType.Error
        ) {
            leftValue = this.createNumber(0);
        }

        if (
            rightValue.type === ValueType.Null ||
            rightValue.type === ValueType.Error
        ) {
            rightValue = this.createNumber(0);
        }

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
            default:
                throw new Error(`Unsupported unary operator '${operator}'`);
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

            if (
                leftValue.type === ValueType.Null &&
                rightValue.type === ValueType.Null
            ) {
                return this.createBoolean(true);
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

        const args = funcArgs.map((arg) => this.runExpression(arg));

        return func({
            args,
            step: this.step,
            keyPress: this.keyPress,
            keyHold: this.keyHold,
        });
    }

    // timelapse utilities

    private getTimelapseValue(cellId: CellId, step: number) {
        // cell doesn't exist in the data context
        if (!this.dataContext.has(cellId)) return undefined;

        const values = this.dataContext.get(cellId) ?? [];

        step = Math.max(0, step);

        const cellType = GRAPH.get(cellId)?.type;
        if (!cellType) return undefined;

        switch (cellType) {
            case "constant":
                return values[1] ?? values[0] ?? this.createNull();
            case "stateful":
                return values[step] ?? this.createNull();
        }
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

    private createNull(): NullValue {
        return { type: ValueType.Null, value: null };
    }

    private createRange(values: Value[]): RangeValue {
        return { type: ValueType.Range, value: values };
    }
}
