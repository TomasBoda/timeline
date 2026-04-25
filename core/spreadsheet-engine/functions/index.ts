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
            "This function is used for user interaction using the keyboard while the simulation is running. The function returns true if the provided key is pressed. This function returns true only in the step it was pressed in and its subsequent press requires to release it first.",
        example: '= KEYPRESS("A")',
        category: "Special",
    },
    KEYHOLD: {
        name: "KEYHOLD",
        description:
            "This function is used for user interaction using the keyboard while the simulation is running. This function returns true if the provided key is pressed. This function returns true in all steps, up until the key is released.",
        example: '= KEYHOLD("A")',
        category: "Special",
    },
    DATASET: {
        name: "DATASET",
        description:
            "This function retrieves the imported dataset using its key, more specifically the values of the corresponding column.",
        example: '= DATASET("bitcoin", "price")',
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
            "This function returns the absolute value of the provided number.",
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
            "This function returns the arctangent of the provided vertical and horizontal components of a vector.",
        example: "= ATAN(45, 45)",
        category: "Math",
    },
    HYPOT: {
        name: "HYPOT",
        description:
            "This function returns the hypotenuse of the provided horizontal and vertical components of a vector.",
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
            "This function returns the number of numeric values in the provided list of values.",
        example: "= COUNT(A2:A5)",
        category: "Range",
    },
    COUNTIF: {
        name: "COUNTIF",
        description:
            "This function returns the number of values in the provided list that are equal to the provided value.",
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
            "This function returns a value from the list of values at the provided index",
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
        description: "This function converts the provided value as a number.",
        example: '= NUMBER("10")',
        category: "Convert",
    },
    BOOLEAN: {
        name: "BOOLEAN",
        description: "This function converts the provided value as a boolean.",
        example: '= BOOLEAN("TRUE")',
        category: "Convert",
    },
    // graph functions
    IMAGE: {
        name: "IMAGE",
        description:
            "This function loads the image from the provided URL and renders it inside the boundaries specified by the the POINT values.",
        example: '= IMAGE("image.png", POINT(10, 10), POINT(50, 50))',
        category: "Graph",
    },
    ASPECTRATIO: {
        name: "ASPECTRATIO",
        description:
            "This function renders the provided image using the specified aspect ratio.",
        example: '= ASPECTRATIO("none", "image.png")',
        category: "Graph",
    },
    CONTINUOUS: {
        name: "CONTINUOUS",
        description:
            "This function returns a continuous scale that can contain value in the specified range.",
        example: "= CONTINUOUS(10, 20)",
        category: "Graph",
    },
    CATEGORICAL: {
        name: "CATEGORICAL",
        description:
            "This function returns a categorical scale that can contain categorical values specified in the given array of strings.",
        example: '= CATEGORICAL("red", "green", "blue")',
        category: "Graph",
    },
    TEXT: {
        name: "TEXT",
        description:
            "This function renders the provided text string at the specified point.",
        example: '= TEXT(POINT(10, 20), "Hello, World!")',
        category: "Graph",
    },
    BUBBLE: {
        name: "BUBBLE",
        description:
            "This function renders a bubble at the specified point. The last two parameters specify the width and height of the bubble in pixels.",
        example: "= BUBBLE(POINT(50, 50), 20, 20)",
        category: "Graph",
    },
    SHAPE: {
        name: "SHAPE",
        description:
            "This function creates a generic shape specified by the provided array of points.",
        example: "= SHAPE(POINT(10, 10), POINT(20, 20), POINT(15, 15))",
        category: "Graph",
    },
    LINE: {
        name: "LINE",
        description:
            "This function renders a line specified by the provided array of points",
        example: "= LINE(POINT(1, 10), POINT(2, 15), POINT(3, 5))",
        category: "Graph",
    },
    COLUMN: {
        name: "COLUMN",
        description:
            "This function renders a filled rectangle for use in a column chart. It creates a rectangle that fills the whole area for a given categorical value and has a specified height.",
        example: '= COLUMN("apple", 75)',
        category: "Graph",
    },
    BAR: {
        name: "BAR",
        description:
            "This function renders a rectangle for use in a bar chart. It creates a rectangle that fills the whole area for a given categorical value and has a specified width.",
        example: '= BAR(50, "Germany")',
        category: "Graph",
    },
    FILLCOLOR: {
        name: "FILLCOLOR",
        description:
            "This function is used to specify the color of the provided graph.",
        example: '= FILLCOLOR("RED", B5)',
        category: "Graph",
    },
    STROKECOLOR: {
        name: "STROKECOLOR",
        description:
            "This function is used to specify the stroke color of the provided graph.",
        example: '= STROKECOLOR("RED", B5)',
        category: "Graph",
    },
    FONT: {
        name: "FONT",
        description:
            "This function is used to specify the font of the provided graph.",
        example: '= FONT("Arial", "BLACK", B5)',
        category: "Graph",
    },
    NEST: {
        name: "NEST",
        description:
            "This function creates a shape that occupies an explicitly specified space using the four coordinates as left and right X value and top and bottom Y values. Inside this explicitly specified space, the nested shape is drawn, using its own scales.",
        example: "= NEST(POINT(10, 10), POINT(50, 50), B5)",
        category: "Graph",
    },
    NESTX: {
        name: "NESTX",
        description:
            "Same as with the NEST function, but this primitive only overrides the X scale of the nested shape while the Y scale is left unchanged and can be shared with other shapes.",
        example: "= NESTX(50, 75, B5)",
        category: "Graph",
    },
    NESTY: {
        name: "NESTY",
        description:
            "Same as with the NEST function, but this primitive only overrides the Y scale of the nested shape while the X scale is left unchanged and can be shared with other shapes.",
        example: "= NESTY(50, 75, B5)",
        category: "Graph",
    },
    SCALE: {
        name: "SCALE",
        description:
            "This function overrides the automatically inferred scale with an explicitly specified one. You can use this to define a custom minimal and maximal value. To create scales use either CONTINUOUS or CATEGORICAL functions.",
        example: "= SCALE(CONTINUOUS(0, 100), CONTINUOUS(25, 50), B5)",
        category: "Graph",
    },
    SCALEX: {
        name: "SCALEX",
        description:
            "Same as with the scale function, but overrides the automatically inferred X scale.",
        example: "= SCALEX(CONTINUOUS(0, 100), B5)",
        category: "Graph",
    },
    SCALEY: {
        name: "SCALEY",
        description:
            "Same as with the scale function, but overrides the automatically inferred Y scale.",
        example: "= SCALEY(CONTINUOUS(25, 50), B5)",
        category: "Graph",
    },
    PADDING: {
        name: "PADDING",
        description:
            "This function adds a padding around the given shape. The padding is specified as top, right, bottom, left. This will subtract the padding from the available space and draw the nested shape into the smaller space.",
        example: "= PADDING(10, 10, 10, 10, B5)",
        category: "Graph",
    },
    OVERLAY: {
        name: "OVERLAY",
        description:
            "This function composes the given array of shapes by drawing them all in the same chart area. This calculates the scale of all nested shapes and those are then automatically aligned based on their coordinates.",
        example: "= OVERLAY(B1, B2, B3)",
        category: "Graph",
    },
    AXES: {
        name: "AXES",
        description:
            "This function draw axes around a given shape. The string parameter can be any string containing the words left, right, bottom and/or top, for example using space as a separator.",
        example: '= AXES("bottom right", B5)',
        category: "Graph",
    },
    POINT: {
        name: "POINT",
        description:
            "This function creates a point specified by the provided x and y coordinates. The point object can be used e.g. in composing line charts.",
        example: "= POINT(10, 20)",
        category: "Graph",
    },
    COORD: {
        name: "COORD",
        description:
            "This function returns a categorical coordinate. It accepts either a string and a number, or a number and a string.",
        example: '= COORD("population", 10)',
        category: "Graph",
    },
    GRAPH: {
        name: "GRAPH",
        description:
            "This function converts the provided graph object into an inline graph displayed inside the spreadsheet cell.",
        example: "= GRAPH(B5)",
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
