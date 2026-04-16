import { ValueType } from "@/core/spreadsheet-engine/runtime";

export const NUMERIC_LITERALS = [
    {
        formula: "= 12",
        result: { type: ValueType.Number, value: 12 },
    },
    {
        formula: "= 20.5",
        result: { type: ValueType.Number, value: 20.5 },
    },
    {
        formula: "= 5.682",
        result: { type: ValueType.Number, value: 5.682 },
    },
    {
        formula: "= -12",
        result: { type: ValueType.Number, value: -12 },
    },
    {
        formula: "= -20.5",
        result: { type: ValueType.Number, value: -20.5 },
    },
    {
        formula: "= -5.682",
        result: { type: ValueType.Number, value: -5.682 },
    },
];

export const BOOLEAN_LITERALS = [
    {
        formula: "= TRUE",
        result: { type: ValueType.Boolean, value: true },
    },
    {
        formula: "= FALSE",
        result: { type: ValueType.Boolean, value: false },
    },
    {
        formula: "= !TRUE",
        result: { type: ValueType.Boolean, value: false },
    },
    {
        formula: "= !FALSE",
        result: { type: ValueType.Boolean, value: true },
    },
];

export const STRING_LITERALS = [
    {
        formula: '= ""',
        result: { type: ValueType.String, value: "" },
    },
    {
        formula: '= "   "',
        result: { type: ValueType.String, value: "   " },
    },
    {
        formula: '= "Hello, world!"',
        result: { type: ValueType.String, value: "Hello, world!" },
    },
    {
        formula: '= "12"',
        result: { type: ValueType.String, value: "12" },
    },
    {
        formula: '= "20.5"',
        result: { type: ValueType.String, value: "20.5" },
    },
    {
        formula: '= "TRUE"',
        result: { type: ValueType.String, value: "TRUE" },
    },

    {
        formula: '= "FALSE"',
        result: { type: ValueType.String, value: "FALSE" },
    },
];

export const NULL_LITERALS = [
    {
        formula: "= NULL",
        result: { type: ValueType.Null, value: null },
    },
    {
        formula: "= null",
        result: { type: ValueType.Null, value: null },
    },
    {
        formula: "= Null",
        result: { type: ValueType.Null, value: null },
    },
];

export const ADDITIVE_BINARY_EXPRESSIONS = [
    {
        formula: "= 1 + 2",
        result: { type: ValueType.Number, value: 1 + 2 },
    },
    {
        formula: "= 1 - 2",
        result: { type: ValueType.Number, value: 1 - 2 },
    },
    {
        formula: "= 1 + 2 - 3",
        result: { type: ValueType.Number, value: 1 + 2 - 3 },
    },
    {
        formula: "= (1 + 2) - 3",
        result: { type: ValueType.Number, value: 1 + 2 - 3 },
    },
    {
        formula: "= 1 + (2 - 3)",
        result: { type: ValueType.Number, value: 1 + (2 - 3) },
    },
];

export const MULTIPLICATIVE_BINARY_EXPRESSIONS = [
    {
        formula: "= 1 * 2",
        result: { type: ValueType.Number, value: 1 * 2 },
    },
    {
        formula: "= 1 / 2",
        result: { type: ValueType.Number, value: 1 / 2 },
    },
    {
        formula: "= 1 % 2",
        result: { type: ValueType.Number, value: 1 % 2 },
    },
    {
        formula: "= 2 * 3 / 4",
        result: { type: ValueType.Number, value: (2 * 3) / 4 },
    },
    {
        formula: "= (2 * 3) / 4",
        result: { type: ValueType.Number, value: (2 * 3) / 4 },
    },
    {
        formula: "= 2 * (3 / 4)",
        result: { type: ValueType.Number, value: 2 * (3 / 4) },
    },
];

export const BINARY_EXPRESSIONS = [
    {
        formula: "= 1 + 2 * 3",
        result: { type: ValueType.Number, value: 1 + 2 * 3 },
    },
    {
        formula: "= (1 + 2) * 3",
        result: { type: ValueType.Number, value: (1 + 2) * 3 },
    },
    {
        formula: "= 1 + (2 * 3)",
        result: { type: ValueType.Number, value: 1 + 2 * 3 },
    },
    {
        formula: "= 1 - 2 / 3",
        result: { type: ValueType.Number, value: 1 - 2 / 3 },
    },
    {
        formula: "= (1 - 2) / 3",
        result: { type: ValueType.Number, value: (1 - 2) / 3 },
    },
    {
        formula: "= 1 - (2 / 3)",
        result: { type: ValueType.Number, value: 1 - 2 / 3 },
    },
    {
        formula: "= 1 + 2 % 3",
        result: { type: ValueType.Number, value: 1 + (2 % 3) },
    },
    {
        formula: "= (1 + 2) % 3",
        result: { type: ValueType.Number, value: (1 + 2) % 3 },
    },
    {
        formula: "= 1 + (2 % 3)",
        result: { type: ValueType.Number, value: 1 + (2 % 3) },
    },
];

export const UNARY_EXPRESSIONS = [
    {
        formula: "= -12",
        result: { type: ValueType.Number, value: -12 },
    },
    {
        formula: "= --12",
        result: { type: ValueType.Number, value: 12 },
    },
    {
        formula: "= ---12",
        result: { type: ValueType.Number, value: -12 },
    },
    {
        formula: "= !TRUE",
        result: { type: ValueType.Boolean, value: false },
    },
    {
        formula: "= !FALSE",
        result: { type: ValueType.Boolean, value: true },
    },
    {
        formula: "= !!!!TRUE",
        result: { type: ValueType.Boolean, value: true },
    },
    {
        formula: "= !!!!!FALSE",
        result: { type: ValueType.Boolean, value: false },
    },
];

export const RELATIONAL_EXPRESSIONS = [
    {
        formula: "= 1 == 2",
        // @ts-ignore
        result: { type: ValueType.Boolean, value: 1 == 2 },
    },
    {
        formula: "= 1 != 2",
        // @ts-ignore
        result: { type: ValueType.Boolean, value: 1 != 2 },
    },
    {
        formula: "= 1 > 2",
        result: { type: ValueType.Boolean, value: 1 > 2 },
    },
    {
        formula: "= 1 < 2",
        result: { type: ValueType.Boolean, value: 1 < 2 },
    },
    {
        formula: "= 1 >= 2",
        result: { type: ValueType.Boolean, value: 1 >= 2 },
    },
    {
        formula: "= 1 <= 2",
        result: { type: ValueType.Boolean, value: 1 <= 2 },
    },
];
