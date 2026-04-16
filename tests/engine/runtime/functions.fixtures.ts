import { ValueType } from "@/core/spreadsheet-engine/runtime";

export const ABS = [
    {
        formula: "= ABS(0)",
        result: { type: ValueType.Number, value: 0 },
    },
    {
        formula: "= ABS(1.234)",
        result: { type: ValueType.Number, value: 1.234 },
    },
    {
        formula: "= ABS(-5.678)",
        result: { type: ValueType.Number, value: 5.678 },
    },
];

export const FLOOR = [
    {
        formula: "= FLOOR(1.0001)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= FLOOR(1.9999)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= FLOOR(-1.0001)",
        result: { type: ValueType.Number, value: -2 },
    },
    {
        formula: "= FLOOR(-1.9999)",
        result: { type: ValueType.Number, value: -2 },
    },
    {
        formula: "= FLOOR(0)",
        result: { type: ValueType.Number, value: 0 },
    },
];

export const CEILING = [
    {
        formula: "= CEILING(1.0001)",
        result: { type: ValueType.Number, value: 2 },
    },
    {
        formula: "= CEILING(1.9999)",
        result: { type: ValueType.Number, value: 2 },
    },
    {
        formula: "= CEILING(-1.0001)",
        result: { type: ValueType.Number, value: -1 },
    },
    {
        formula: "= CEILING(-1.9999)",
        result: { type: ValueType.Number, value: -1 },
    },
    {
        formula: "= CEILING(0)",
        result: { type: ValueType.Number, value: 0 },
    },
];

export const POWER = [
    {
        formula: "= POWER(0, 3)",
        result: { type: ValueType.Number, value: 0 },
    },
    {
        formula: "= POWER(1, 3)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= POWER(2, 3)",
        result: { type: ValueType.Number, value: 8 },
    },
    {
        formula: "= POWER(3, 3)",
        result: { type: ValueType.Number, value: 27 },
    },
    {
        formula: "= POWER(4, 3)",
        result: { type: ValueType.Number, value: 64 },
    },
    {
        formula: "= POWER(-0, 3)",
        result: { type: ValueType.Number, value: 0 },
    },
    {
        formula: "= POWER(-1, 3)",
        result: { type: ValueType.Number, value: -1 },
    },
    {
        formula: "= POWER(-2, 3)",
        result: { type: ValueType.Number, value: -8 },
    },
    {
        formula: "= POWER(-3, 3)",
        result: { type: ValueType.Number, value: -27 },
    },
    {
        formula: "= POWER(-4, 3)",
        result: { type: ValueType.Number, value: -64 },
    },
    {
        formula: "= POWER(0, -3)",
        result: { type: ValueType.Number, value: 0 },
    },
    {
        formula: "= POWER(1, -3)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= POWER(2, -3)",
        result: { type: ValueType.Number, value: 1 / 8 },
    },
    {
        formula: "= POWER(3, -3)",
        result: { type: ValueType.Number, value: 1 / 27 },
    },
    {
        formula: "= POWER(4, -3)",
        result: { type: ValueType.Number, value: 1 / 64 },
    },
    {
        formula: "= POWER(-0, -3)",
        result: { type: ValueType.Number, value: 0 },
    },
    {
        formula: "= POWER(-1, -3)",
        result: { type: ValueType.Number, value: -1 },
    },
    {
        formula: "= POWER(-2, -3)",
        result: { type: ValueType.Number, value: -1 / 8 },
    },
    {
        formula: "= POWER(-3, -3)",
        result: { type: ValueType.Number, value: -1 / 27 },
    },
    {
        formula: "= POWER(-4, -3)",
        result: { type: ValueType.Number, value: -1 / 64 },
    },
    {
        formula: "= POWER(0, 0)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= POWER(1, 0)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= POWER(2, 0)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= POWER(3, 0)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= POWER(4, 0)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= POWER(-0, 0)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= POWER(-1, 0)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= POWER(-2, 0)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= POWER(-3, 0)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= POWER(-4, 0)",
        result: { type: ValueType.Number, value: 1 },
    },
];

export const PI = [
    {
        formula: "= PI()",
        result: { type: ValueType.Number, value: Math.PI },
    },
];

export const SIN = [
    {
        formula: "= SIN(0)",
        result: { type: ValueType.Number, value: 0 },
    },
    {
        formula: "= SIN(45)",
        result: { type: ValueType.Number, value: Math.sin(45) },
    },
    {
        formula: "= SIN(90)",
        result: { type: ValueType.Number, value: Math.sin(90) },
    },
    {
        formula: "= SIN(180)",
        result: { type: ValueType.Number, value: Math.sin(180) },
    },
    {
        formula: "= SIN(360)",
        result: { type: ValueType.Number, value: Math.sin(360) },
    },
];

export const COS = [
    {
        formula: "= COS(0)",
        result: { type: ValueType.Number, value: 0 },
    },
    {
        formula: "= COS(45)",
        result: { type: ValueType.Number, value: Math.cos(45) },
    },
    {
        formula: "= COS(90)",
        result: { type: ValueType.Number, value: Math.cos(90) },
    },
    {
        formula: "= COS(180)",
        result: { type: ValueType.Number, value: Math.cos(180) },
    },
    {
        formula: "= COS(360)",
        result: { type: ValueType.Number, value: Math.cos(360) },
    },
];

export const TAN = [
    {
        formula: "= TAN(0)",
        result: { type: ValueType.Number, value: 0 },
    },
    {
        formula: "= TAN(45)",
        result: { type: ValueType.Number, value: Math.tan(45) },
    },
    {
        formula: "= TAN(90)",
        result: { type: ValueType.Number, value: Math.tan(90) },
    },
    {
        formula: "= TAN(180)",
        result: { type: ValueType.Number, value: Math.tan(180) },
    },
    {
        formula: "= TAN(360)",
        result: { type: ValueType.Number, value: Math.tan(360) },
    },
];

export const RADIANS = [
    {
        formula: "= RADIANS(0)",
        result: { type: ValueType.Number, value: 0 },
    },
    {
        formula: "= RADIANS(45)",
        result: { type: ValueType.Number, value: Math.PI / 4 },
    },
    {
        formula: "= RADIANS(90)",
        result: { type: ValueType.Number, value: Math.PI / 2 },
    },
    {
        formula: "= RADIANS(180)",
        result: { type: ValueType.Number, value: Math.PI },
    },
    {
        formula: "= RADIANS(360)",
        result: { type: ValueType.Number, value: Math.PI * 2 },
    },
];

export const LOG = [
    {
        formula: "= LOG(10)",
        result: { type: ValueType.Number, value: Math.log(10) },
    },
    {
        formula: "= LOG(100)",
        result: { type: ValueType.Number, value: Math.log(100) },
    },
    {
        formula: "= LOG(1000)",
        result: { type: ValueType.Number, value: Math.log(1000) },
    },
    {
        formula: "= LOG(10000)",
        result: { type: ValueType.Number, value: Math.log(10000) },
    },
    {
        formula: "= LOG(100000)",
        result: { type: ValueType.Number, value: Math.log(100000) },
    },
];

export const EXP = [
    {
        formula: "= EXP(1)",
        result: { type: ValueType.Number, value: Math.exp(1) },
    },
    {
        formula: "= EXP(2)",
        result: { type: ValueType.Number, value: Math.exp(2) },
    },
    {
        formula: "= EXP(3)",
        result: { type: ValueType.Number, value: Math.exp(3) },
    },
    {
        formula: "= EXP(4)",
        result: { type: ValueType.Number, value: Math.exp(4) },
    },
    {
        formula: "= EXP(5)",
        result: { type: ValueType.Number, value: Math.exp(5) },
    },
];

export const SQRT = [
    {
        formula: "= SQRT(1)",
        result: { type: ValueType.Number, value: Math.sqrt(1) },
    },
    {
        formula: "= SQRT(2)",
        result: { type: ValueType.Number, value: Math.sqrt(2) },
    },
    {
        formula: "= SQRT(3)",
        result: { type: ValueType.Number, value: Math.sqrt(3) },
    },
    {
        formula: "= SQRT(4)",
        result: { type: ValueType.Number, value: Math.sqrt(4) },
    },
    {
        formula: "= SQRT(5)",
        result: { type: ValueType.Number, value: Math.sqrt(5) },
    },
    {
        formula: "= SQRT(-1)",
        result: { type: ValueType.Error, value: "Invalid SQRT input" },
    },
];

export const ROUND = [
    {
        formula: "= ROUND(1.234, 0)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= ROUND(1.234, 1)",
        result: { type: ValueType.Number, value: 1.2 },
    },
    {
        formula: "= ROUND(1.234, 2)",
        result: { type: ValueType.Number, value: 1.23 },
    },
    {
        formula: "= ROUND(1.234, 3)",
        result: { type: ValueType.Number, value: 1.234 },
    },
    {
        formula: "= ROUND(1.234, -1)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= ROUND(1.234, -2)",
        result: { type: ValueType.Number, value: 1 },
    },
    {
        formula: "= ROUND(1.234, -3)",
        result: { type: ValueType.Number, value: 1 },
    },
];

export const NORM = [
    {
        formula: "= NORM()",
        result: { type: ValueType.Number, value: 0 },
    },
];

export const IF = [
    {
        formula: '= IF(TRUE, "yes", "no")',
        result: { type: ValueType.String, value: "yes" },
    },
    {
        formula: '= IF(FALSE, "yes", "no")',
        result: { type: ValueType.String, value: "no" },
    },
    {
        formula: '= IF(1 > 2, "yes", "no")',
        result: { type: ValueType.String, value: "no" },
    },
    {
        formula: '= IF(1 < 2, "yes", "no")',
        result: { type: ValueType.String, value: "yes" },
    },
];

export const AND = [
    {
        formula: "= AND(TRUE, TRUE)",
        result: { type: ValueType.Boolean, value: true },
    },
    {
        formula: "= AND(TRUE, FALSE)",
        result: { type: ValueType.Boolean, value: false },
    },
    {
        formula: "= AND(FALSE, TRUE)",
        result: { type: ValueType.Boolean, value: false },
    },
    {
        formula: "= AND(FALSE, FALSE)",
        result: { type: ValueType.Boolean, value: false },
    },
];

export const OR = [
    {
        formula: "= OR(TRUE, TRUE)",
        result: { type: ValueType.Boolean, value: true },
    },
    {
        formula: "= OR(TRUE, FALSE)",
        result: { type: ValueType.Boolean, value: true },
    },
    {
        formula: "= OR(FALSE, TRUE)",
        result: { type: ValueType.Boolean, value: true },
    },
    {
        formula: "= OR(FALSE, FALSE)",
        result: { type: ValueType.Boolean, value: false },
    },
];

export const LEFT = [
    {
        formula: '= LEFT("hello", 0)',
        result: { type: ValueType.String, value: "" },
    },
    {
        formula: '= LEFT("hello", 1)',
        result: { type: ValueType.String, value: "h" },
    },
    {
        formula: '= LEFT("hello", 2)',
        result: { type: ValueType.String, value: "he" },
    },
    {
        formula: '= LEFT("hello", 3)',
        result: { type: ValueType.String, value: "hel" },
    },
    {
        formula: '= LEFT("hello", 4)',
        result: { type: ValueType.String, value: "hell" },
    },
    {
        formula: '= LEFT("hello", 5)',
        result: { type: ValueType.String, value: "hello" },
    },
    {
        formula: '= LEFT("hello", 6)',
        result: { type: ValueType.String, value: "hello" },
    },
    {
        formula: '= LEFT("hello", 7)',
        result: { type: ValueType.String, value: "hello" },
    },
];

export const RIGHT = [
    {
        formula: '= RIGHT("hello", 0)',
        result: { type: ValueType.String, value: "" },
    },
    {
        formula: '= RIGHT("hello", 1)',
        result: { type: ValueType.String, value: "o" },
    },
    {
        formula: '= RIGHT("hello", 2)',
        result: { type: ValueType.String, value: "lo" },
    },
    {
        formula: '= RIGHT("hello", 3)',
        result: { type: ValueType.String, value: "llo" },
    },
    {
        formula: '= RIGHT("hello", 4)',
        result: { type: ValueType.String, value: "ello" },
    },
    {
        formula: '= RIGHT("hello", 5)',
        result: { type: ValueType.String, value: "hello" },
    },
    {
        formula: '= RIGHT("hello", 6)',
        result: { type: ValueType.String, value: "hello" },
    },
    {
        formula: '= RIGHT("hello", 7)',
        result: { type: ValueType.String, value: "hello" },
    },
];

export const MID = [
    {
        formula: '= MID("hello", 0, 0)',
        result: { type: ValueType.String, value: "hello" },
    },
    {
        formula: '= MID("hello", 1, 1)',
        result: { type: ValueType.String, value: "ell" },
    },
    {
        formula: '= MID("hello", 2, 2)',
        result: { type: ValueType.String, value: "l" },
    },
];

export const LEN = [
    {
        formula: '= LEN("yes")',
        result: { type: ValueType.Number, value: 3 },
    },
    {
        formula: '= LEN("no")',
        result: { type: ValueType.Number, value: 2 },
    },
    {
        formula: '= LEN("hello")',
        result: { type: ValueType.Number, value: 5 },
    },
    {
        formula: '= LEN("")',
        result: { type: ValueType.Number, value: 0 },
    },
];
