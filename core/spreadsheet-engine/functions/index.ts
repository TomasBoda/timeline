import { FuncCall } from "../runtime";
import { ConvertFunctions } from "./functions.convert";
import { GraphFunctions } from "./functions.graph";
import { LogicalFunctions } from "./functions.logical";
import { MathFunctions } from "./functions.math";
import { RangeFunctions } from "./functions.range";
import { SpecialFunctions } from "./functions.special";
import { StringFunctions } from "./functions.string";

export const SUPPORTED_FUNCTIONS = [
    // special functions
    "KEYPRESS",
    "KEYHOLD",
    "DATASET",
    "STEP",
    // math functions
    "ABS",
    "FLOOR",
    "CEILING",
    "POWER",
    "PI",
    "SIN",
    "COS",
    "TAN",
    "ATAN",
    "HYPOT",
    "RADIANS",
    "LOG",
    "EXP",
    "SQRT",
    "ROUND",
    "NORM",
    "STDDEV",
    "SIGN",
    "RAND",
    "RANDBETWEEN",
    "MIN",
    "MAX",
    "SUM",
    "PRODUCT",
    "AVERAGE",
    "COUNT",
    "COUNTIF",
    // logical functions
    "IF",
    "AND",
    "OR",
    // range functions
    "CHOICE",
    "INDEX",
    "MATCH",
    // string functions
    "CONCAT",
    "LEFT",
    "RIGHT",
    "MID",
    "LEN",
    // convert functions
    "NUMBER",
    "BOOLEAN",
    // graph functions
    "IMAGE",
    "ASPECTRATIO",
    "CONTINUOUS",
    "CATEGORICAL",
    "TEXT",
    "BUBBLE",
    "SHAPE",
    "LINE",
    "COLUMN",
    "BAR",
    "FILLCOLOR",
    "STROKECOLOR",
    "FONT",
    "NEST",
    "NESTX",
    "NESTY",
    "SCALE",
    "SCALEX",
    "SCALEY",
    "PADDING",
    "OVERLAY",
    "AXES",
    "POINT",
    "COORD",
    "GRAPH",
] as const;

export type FunctionName = (typeof SUPPORTED_FUNCTIONS)[number];

type FunctionCategory =
    | "Math"
    | "Special"
    | "Range"
    | "Graph"
    | "Text"
    | "Logical"
    | "Convert"
    | "Simulation";

export interface FunctionInfo {
    name: string;
    description: string;
    example: string;
    category: FunctionCategory;
}

const FUNCTIONS_INFO: {
    [key in FunctionName]: FunctionInfo;
} = {
    // special functions
    KEYPRESS: {
        name: "KEYPRESS",
        description:
            "This function is used for user interaction using the keyboard while the simulation is running. Returns true if the provided key is pressed. This function returns true only in the step it was pressed in and its subsequent press required to release it first.",
        example: '= KEYPRESS("A")',
        category: "Special",
    },
    KEYHOLD: {
        name: "KEYHOLD",
        description:
            "This function is used for user interaction using the keyboard while the simulation is running. Returns true if the provided key is pressed. This function returns true until the key is released.",
        example: '= KEYHOLD("A")',
        category: "Special",
    },
    DATASET: {
        name: "DATASET",
        description:
            "This function retrieves an array of values of the corresponding column of the provided CSV dataset.",
        example: '= DATASET("btc", "price")',
        category: "Special",
    },
    STEP: {
        name: "STEP",
        description:
            "This function returns the current step of the simulation.",
        example: "= STEP()",
        category: "Simulation",
    },
    // math functions
    ABS: {
        name: "ABS",
        description:
            "This function returns the absolute value of the provided numeric value.",
        example: "= ABS(-12.5)",
        category: "Math",
    },
    FLOOR: {
        name: "FLOOR",
        description:
            "This function returns the largest integer less than or equal to the provided numeric value.",
        example: "= FLOOR(10.8)",
        category: "Math",
    },
    CEILING: {
        name: "CEILING",
        description:
            "This function returns the smallest integer greater than or equal to the provided numeric value.",
        example: "= CEILING(6.2)",
        category: "Math",
    },
    POWER: {
        name: "POWER",
        description:
            "This function returns the result of raising the first argument to the power of the second argument.",
        example: "= POWER(2, 3)",
        category: "Math",
    },
    PI: {
        name: "PI",
        description: "This function returns the value of pi.",
        example: "= PI()",
        category: "Math",
    },
    SIN: {
        name: "SIN",
        description:
            "This function returns the sine of the provided numeric value.",
        example: "= SIN(45)",
        category: "Math",
    },
    COS: {
        name: "COS",
        description:
            "This function returns the cosine of the provided numeric value.",
        example: "= COS(45)",
        category: "Math",
    },
    TAN: {
        name: "TAN",
        description:
            "This function returns the tangent of the provided numeric value.",
        example: "= TAN(45)",
        category: "Math",
    },
    ATAN: {
        name: "ATAN",
        description:
            "This function returns the arctangent of the provided numeric value.",
        example: "= ATAN(45, 45)",
        category: "Math",
    },
    HYPOT: {
        name: "HYPOT",
        description:
            "This function returns the hypotenuse of the provided numeric values.",
        example: "= HYPOT(45, 45)",
        category: "Math",
    },
    RADIANS: {
        name: "RADIANS",
        description:
            "This function converts the provided angle in degrees to radians.",
        example: "= RADIANS(180)",
        category: "Math",
    },
    LOG: {
        name: "LOG",
        description:
            "This function returns the natural logarithm of the provided numeric value.",
        example: "= LOG(15)",
        category: "Math",
    },
    EXP: {
        name: "EXP",
        description:
            "This function returns the result of raising e to the power of the provided numeric value.",
        example: "= EXP(12)",
        category: "Math",
    },
    SQRT: {
        name: "SQRT",
        description:
            "This function returns the square root of the provided numeric value.",
        example: "= SQRT(9)",
        category: "Math",
    },
    ROUND: {
        name: "ROUND",
        description:
            "This function returns the provided numeric value rounded to the specified number of decimal places.",
        example: "= ROUND(10.583, 2)",
        category: "Math",
    },
    NORM: {
        name: "NORM",
        description:
            "This function returns a random number from a normal distribution with a mean of 0 and a standard deviation of 1.",
        example: "= NORM()",
        category: "Math",
    },
    STDDEV: {
        name: "STDDEV",
        description:
            "This function returns the standard deviation of the provided list of numeric values.",
        example: "= STDDEV(A2:A5)",
        category: "Math",
    },
    SIGN: {
        name: "SIGN",
        description:
            "This function returns the sign of the provided numeric value. Returns 1 if the value is positive, -1 if the value is negative, and 0 if the value is zero.",
        example: "= SIGN(10)",
        category: "Math",
    },
    RAND: {
        name: "RAND",
        description:
            "This function returns a random floating point number between 0 and 1.",
        example: "= RAND()",
        category: "Math",
    },
    RANDBETWEEN: {
        name: "RANDBETWEEN",
        description:
            "This function returns a random integer between the two provided values. The first argument is the minimum value and the second argument is the maximum value.",
        example: "= RANDBETWEEN(5, 12)",
        category: "Math",
    },
    MIN: {
        name: "MIN",
        description:
            "This function returns the minimum value from the provided list of numeric values.",
        example: "= MIN(A2:A5)",
        category: "Math",
    },
    MAX: {
        name: "MAX",
        description:
            "This function returns the maximum value from the provided list of numeric values.",
        example: "= MAX(A2:A5)",
        category: "Math",
    },
    SUM: {
        name: "SUM",
        description:
            "This function returns the sum of the provided list of numeric values.",
        example: "= SUM(A2:A5)",
        category: "Math",
    },
    PRODUCT: {
        name: "PRODUCT",
        description:
            "This function returns the product of the provided list of numeric values.",
        example: "= PRODUCT(A2:A5)",
        category: "Math",
    },
    AVERAGE: {
        name: "AVERAGE",
        description:
            "This function returns the average of the provided list of numeric values.",
        example: "= AVERAGE(A2:A5)",
        category: "Math",
    },
    COUNT: {
        name: "COUNT",
        description:
            "This function returns the number of numeric values in the provided list.",
        example: "= COUNT(A2:A5)",
        category: "Range",
    },
    COUNTIF: {
        name: "COUNTIF",
        description:
            "This function returns the number of values in the provided list that meet the provided condition.",
        example: "= COUNTIF(A2:A5, TRUE)",
        category: "Range",
    },
    // logical functions
    IF: {
        name: "IF",
        description:
            "This function returns one of two values based on the provided condition. If the condition is true, the first argument is returned. Otherwise, the second argument is returned.",
        example: '= IF(10 > 20, "Yes", "No")',
        category: "Logical",
    },
    AND: {
        name: "AND",
        description:
            "This function returns true if all of the provided arguments are true. Otherwise, it returns false.",
        example: "= AND(10 > 20, TRUE)",
        category: "Logical",
    },
    OR: {
        name: "OR",
        description:
            "This function returns true if at least one of the provided arguments is true. Otherwise, it returns false.",
        example: "= OR(10 > 20, FALSE)",
        category: "Logical",
    },
    // range functions
    CHOICE: {
        name: "CHOICE",
        description:
            "This function returns a random value from the provided list of values.",
        example: "= CHOICE(10, 20, 30)",
        category: "Math",
    },
    INDEX: {
        name: "INDEX",
        description:
            "This function returns the value at the provided index in the provided list.",
        example: "= INDEX(A2:A5, 2)",
        category: "Range",
    },
    MATCH: {
        name: "MATCH",
        description:
            "This function returns the index of the provided value in the provided list. If the value is not found, it returns -1.",
        example: '= MATCH("ID", A2:A5)',
        category: "Range",
    },
    // string functions
    CONCAT: {
        name: "CONCAT",
        description:
            "This function returns a concatenated string of the provided list of values.",
        example: '= CONCAT("Hello", "World", "!")',
        category: "Text",
    },
    LEFT: {
        name: "LEFT",
        description:
            "This function returns the left part of the provided string. The first argument is the string and the second argument is the number of characters to return.",
        example: '= LEFT("Hello", 5)',
        category: "Text",
    },
    RIGHT: {
        name: "RIGHT",
        description:
            "This function returns the right part of the provided string. The first argument is the string and the second argument is the number of characters to return.",
        example: '= RIGHT("Hello", 5)',
        category: "Text",
    },
    MID: {
        name: "MID",
        description:
            "This function returns the middle part of the provided string. The first argument is the string, the second argument is the starting index, and the third argument is the number of characters to return.",
        example: '= MID("Hello", 1, 5)',
        category: "Text",
    },
    LEN: {
        name: "LEN",
        description: "This function returns the length of the provided string.",
        example: '= LEN("Hello")',
        category: "Text",
    },
    // convert functions
    NUMBER: {
        name: "NUMBER",
        description: "This function returns the provided value as a number.",
        example: '= NUMBER("10")',
        category: "Convert",
    },
    BOOLEAN: {
        name: "BOOLEAN",
        description: "This function returns the provided value as a boolean.",
        example: '= BOOLEAN("TRUE")',
        category: "Convert",
    },
    // graph functions
    IMAGE: {
        name: "IMAGE",
        description:
            "This function returns an image. The first argument is the image name, the second argument is the first point, and the third argument is the second point.",
        example: '= IMAGE("image.png", 10, 20, 30)',
        category: "Graph",
    },
    ASPECTRATIO: {
        name: "ASPECTRATIO",
        description:
            "This function returns an aspect ratio. The first argument is the image name, the second argument is the shape.",
        example: '= ASPECTRATIO("image.png", 10, 20, 30)',
        category: "Graph",
    },
    CONTINUOUS: {
        name: "CONTINUOUS",
        description:
            "This function returns a continuous scale. The first argument is the minimum value and the second argument is the maximum value.",
        example: "= CONTINUOUS(10, 20)",
        category: "Graph",
    },
    CATEGORICAL: {
        name: "CATEGORICAL",
        description:
            "This function returns a categorical scale. The first argument is the minimum value and the second argument is the maximum value.",
        example: "= CATEGORICAL(10, 20)",
        category: "Graph",
    },
    TEXT: {
        name: "TEXT",
        description:
            "This function returns the provided value as a text string.",
        example: '= TEXT("Hello")',
        category: "Graph",
    },
    BUBBLE: {
        name: "BUBBLE",
        description:
            "This function returns a bubble chart. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= BUBBLE(10, 20, 30)",
        category: "Graph",
    },
    SHAPE: {
        name: "SHAPE",
        description:
            "This function returns a shape. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= SHAPE(10, 20, 30)",
        category: "Graph",
    },
    LINE: {
        name: "LINE",
        description:
            "This function returns a line. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= LINE(10, 20, 30)",
        category: "Graph",
    },
    COLUMN: {
        name: "COLUMN",
        description:
            "This function returns a column. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= COLUMN(10, 20, 30)",
        category: "Graph",
    },
    BAR: {
        name: "BAR",
        description:
            "This function returns a bar. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= BAR(10, 20, 30)",
        category: "Graph",
    },
    FILLCOLOR: {
        name: "FILLCOLOR",
        description:
            "This function returns a fill color. The first argument is the color name.",
        example: '= FILLCOLOR("red")',
        category: "Graph",
    },
    STROKECOLOR: {
        name: "STROKECOLOR",
        description:
            "This function returns a stroke color. The first argument is the color name.",
        example: '= STROKECOLOR("red")',
        category: "Graph",
    },
    FONT: {
        name: "FONT",
        description:
            "This function returns a font. The first argument is the font name.",
        example: '= FONT("Arial")',
        category: "Graph",
    },
    NEST: {
        name: "NEST",
        description:
            "This function returns a nest. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= NEST(10, 20, 30)",
        category: "Graph",
    },
    NESTX: {
        name: "NESTX",
        description:
            "This function returns a nest x. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= NESTX(10, 20, 30)",
        category: "Graph",
    },
    NESTY: {
        name: "NESTY",
        description:
            "This function returns a nest y. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= NESTY(10, 20, 30)",
        category: "Graph",
    },
    SCALE: {
        name: "SCALE",
        description:
            "This function returns a scale. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= SCALE(10, 20, 30)",
        category: "Graph",
    },
    SCALEX: {
        name: "SCALEX",
        description:
            "This function returns a scale x. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= SCALEX(10, 20, 30)",
        category: "Graph",
    },
    SCALEY: {
        name: "SCALEY",
        description:
            "This function returns a scale y. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= SCALEY(10, 20, 30)",
        category: "Graph",
    },
    PADDING: {
        name: "PADDING",
        description:
            "This function returns a padding. The first argument is the top padding, the second argument is the right padding, the third argument is the bottom padding, and the fourth argument is the left padding.",
        example: "= PADDING(10, 20, 30, 40)",
        category: "Graph",
    },
    OVERLAY: {
        name: "OVERLAY",
        description:
            "This function returns an overlay. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= OVERLAY(10, 20, 30)",
        category: "Graph",
    },
    AXES: {
        name: "AXES",
        description:
            "This function returns an axes. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: '= AXES("x", "y")',
        category: "Graph",
    },
    POINT: {
        name: "POINT",
        description:
            "This function returns a point. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: "= POINT(10, 20)",
        category: "Graph",
    },
    COORD: {
        name: "COORD",
        description:
            "This function returns a categorical coord. The first argument is the x value, the second argument is the y value, and the third argument is the size value.",
        example: '= COORD("x", 10)',
        category: "Graph",
    },
    GRAPH: {
        name: "GRAPH",
        description:
            "This function returns an inline graph object that is rendered inside the spreadsheet cell.",
        example: "= GRAPH(A2)",
        category: "Graph",
    },
};

const CATEGORY_ORDER: FunctionCategory[] = [
    "Math",
    "Logical",
    "Range",
    "Text",
    "Special",
    "Simulation",
    "Convert",
    "Graph",
];

export const FUNCTIONS_INFO_LIST = (
    Object.values(FUNCTIONS_INFO) as FunctionInfo[]
).sort((a, b) => {
    const categoryOrderA = CATEGORY_ORDER.indexOf(
        a.category as (typeof CATEGORY_ORDER)[number],
    );
    const categoryOrderB = CATEGORY_ORDER.indexOf(
        b.category as (typeof CATEGORY_ORDER)[number],
    );

    if (categoryOrderA !== categoryOrderB) {
        if (categoryOrderA === -1) return 1;
        if (categoryOrderB === -1) return -1;
        return categoryOrderA - categoryOrderB;
    }

    return a.name.localeCompare(b.name);
});

export const FUNCTIONS: { [key in FunctionName]: FuncCall } = {
    // special functions
    KEYPRESS: SpecialFunctions.keypress,
    KEYHOLD: SpecialFunctions.keyhold,
    DATASET: SpecialFunctions.dataset,
    STEP: SpecialFunctions.step,
    // math functions
    ABS: MathFunctions.abs,
    FLOOR: MathFunctions.floor,
    CEILING: MathFunctions.ceiling,
    POWER: MathFunctions.power,
    PI: MathFunctions.pi,
    SIN: MathFunctions.sin,
    COS: MathFunctions.cos,
    TAN: MathFunctions.tan,
    ATAN: MathFunctions.atan,
    HYPOT: MathFunctions.hypot,
    RADIANS: MathFunctions.radians,
    LOG: MathFunctions.log,
    EXP: MathFunctions.exp,
    SQRT: MathFunctions.sqrt,
    ROUND: MathFunctions.round,
    NORM: MathFunctions.norm,
    STDDEV: MathFunctions.stddev,
    SIGN: MathFunctions.sign,
    RAND: MathFunctions.rand,
    RANDBETWEEN: MathFunctions.randbetween,
    MIN: MathFunctions.min,
    MAX: MathFunctions.max,
    SUM: MathFunctions.sum,
    PRODUCT: MathFunctions.product,
    AVERAGE: MathFunctions.average,
    COUNT: MathFunctions.count,
    COUNTIF: MathFunctions.countif,
    // logical functions
    IF: LogicalFunctions.conditional,
    AND: LogicalFunctions.and,
    OR: LogicalFunctions.or,
    // range functions
    CHOICE: RangeFunctions.choice,
    INDEX: RangeFunctions.index,
    MATCH: RangeFunctions.match,
    // string functions
    CONCAT: StringFunctions.concat,
    LEFT: StringFunctions.left,
    RIGHT: StringFunctions.right,
    MID: StringFunctions.mid,
    LEN: StringFunctions.len,
    // convert functions
    NUMBER: ConvertFunctions.number,
    BOOLEAN: ConvertFunctions.boolean,
    // graph functions
    IMAGE: GraphFunctions.image,
    ASPECTRATIO: GraphFunctions.aspectRatio,
    CONTINUOUS: GraphFunctions.scaleContinuous,
    CATEGORICAL: GraphFunctions.scaleCategorical,
    TEXT: GraphFunctions.text,
    BUBBLE: GraphFunctions.bubble,
    SHAPE: GraphFunctions.shape,
    LINE: GraphFunctions.line,
    COLUMN: GraphFunctions.column,
    BAR: GraphFunctions.bar,
    FILLCOLOR: GraphFunctions.fillColor,
    STROKECOLOR: GraphFunctions.strokeColor,
    FONT: GraphFunctions.font,
    NEST: GraphFunctions.nest,
    NESTX: GraphFunctions.nestX,
    NESTY: GraphFunctions.nestY,
    SCALE: GraphFunctions.scale,
    SCALEX: GraphFunctions.scaleX,
    SCALEY: GraphFunctions.scaleY,
    PADDING: GraphFunctions.padding,
    OVERLAY: GraphFunctions.overlay,
    AXES: GraphFunctions.axes,
    POINT: GraphFunctions.point,
    COORD: GraphFunctions.coord,
    GRAPH: GraphFunctions.graph,
};
