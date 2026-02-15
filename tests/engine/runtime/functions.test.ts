import { ValueType } from "@/engine/runtime";
import { useRuntime } from "../runtime/runtime.utils";
import {
    ABS,
    AND,
    CEILING,
    COS,
    EXP,
    FLOOR,
    IF,
    LEFT,
    LEN,
    LOG,
    MID,
    NORM,
    OR,
    PI,
    POWER,
    RADIANS,
    RIGHT,
    ROUND,
    SIN,
    SQRT,
    TAN,
} from "./functions.fixtures";

describe("Functions", () => {
    const { reset, initAndRun, expectValue } = useRuntime();

    beforeEach(() => {
        reset();
    });

    describe("ABS", () => {
        it.each(ABS)(
            'should evaluate ABS "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });

                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("FLOOR", () => {
        it.each(FLOOR)(
            'should evaluate FLOOR "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("CEILING", () => {
        it.each(CEILING)(
            'should evaluate CEILING "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("POWER", () => {
        it.each(POWER)(
            'should evaluate POWER "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("PI", () => {
        it.each(PI)('should evaluate PI "$formula"', ({ formula, result }) => {
            initAndRun({
                A1: formula,
            });
            expectValue("A1", 0, result.type, result.value);
        });
    });

    describe("SIN", () => {
        it.each(SIN)(
            'should evaluate SIN "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("COS", () => {
        it.each(COS)(
            'should evaluate COS "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("TAN", () => {
        it.each(TAN)(
            'should evaluate TAN "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("RADIANS", () => {
        it.each(RADIANS)(
            'should evaluate RADIANS "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("LOG", () => {
        it.each(LOG)(
            'should evaluate LOG "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("EXP", () => {
        it.each(EXP)(
            'should evaluate EXP "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("SQRT", () => {
        it.each(SQRT)(
            'should evaluate SQRT "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("ROUND", () => {
        it.each(ROUND)(
            'should evaluate ROUND "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("NORM", () => {
        it.each(NORM)(
            'should evaluate NORM "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("RAND", () => {
        it("should evaluate correctly", () => {
            const randValue = 0.123;
            const randMock = jest.fn(() => randValue);
            jest.spyOn(Math, "random").mockImplementation(randMock);

            initAndRun({
                A1: "= RAND()",
            });

            // TODO: fix this
            //expect(randMock).toHaveBeenCalledTimes(1);
            expectValue("A1", 0, ValueType.Number, randValue);
        });
    });

    describe("RANDBETWEEN", () => {
        it("should evaluate correctly", () => {
            const randValue = 0.123;
            const randMock = jest.fn(() => randValue);
            jest.spyOn(Math, "random").mockImplementation(randMock);

            const minValue = 1;
            const maxValue = 10;
            const result =
                Math.floor(randValue * (maxValue - minValue + 1)) + minValue;

            initAndRun({
                A1: `= RANDBETWEEN(${minValue}, ${maxValue})`,
            });

            // TODO: fix this
            //expect(randMock).toHaveBeenCalledTimes(1);
            expectValue("A1", 0, ValueType.Number, result);
        });
    });

    describe("CHOICE", () => {
        it("should evaluate correctly", () => {
            const choiceValue = 0.123;
            const choiceMock = jest.fn(() => choiceValue);
            jest.spyOn(Math, "random").mockImplementation(choiceMock);

            const values = [10, 20, 30];
            const index = Math.floor(choiceValue * values.length);

            initAndRun({
                A1: `= CHOICE(${values.join(", ")})`,
            });

            // TODO: fix this
            //expect(choiceMock).toHaveBeenCalledTimes(1);
            expectValue("A1", 0, ValueType.Number, values[index]);
        });
    });

    describe("MIN", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= MIN()",
                A2: "= MIN(1)",
                A3: "= MIN(1, 2)",
                A4: "= MIN(1, 2, 3)",

                A5: "= 1",
                A6: "= 2",
                A7: "= 3",
                A8: "= MIN(A5, A6, A7)",
                A9: "= MIN(A5:A7)",
                A10: "= MIN(A5:A6, A7)",
                A11: "= MIN(A5, A6:A7)",

                A12: "= MIN(A5:A7, 0)",
            });

            expectValue("A1", 0, ValueType.Number, 0);
            expectValue("A2", 0, ValueType.Number, 1);
            expectValue("A3", 0, ValueType.Number, 1);
            expectValue("A4", 0, ValueType.Number, 1);

            expectValue("A8", 0, ValueType.Number, 1);
            expectValue("A9", 0, ValueType.Number, 1);
            expectValue("A10", 0, ValueType.Number, 1);
            expectValue("A11", 0, ValueType.Number, 1);

            expectValue("A12", 0, ValueType.Number, 0);
        });
    });

    describe("MAX", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= MAX()",
                A2: "= MAX(1)",
                A3: "= MAX(1, 2)",
                A4: "= MAX(1, 2, 3)",

                A5: "= 1",
                A6: "= 2",
                A7: "= 3",
                A8: "= MAX(A5, A6, A7)",
                A9: "= MAX(A5:A7)",
                A10: "= MAX(A5:A6, A7)",
                A11: "= MAX(A5, A6:A7)",
                A12: "= MAX(A5:A7, 4)",
            });

            expectValue("A1", 0, ValueType.Number, 0);
            expectValue("A2", 0, ValueType.Number, 1);
            expectValue("A3", 0, ValueType.Number, 2);
            expectValue("A4", 0, ValueType.Number, 3);

            expectValue("A8", 0, ValueType.Number, 3);
            expectValue("A9", 0, ValueType.Number, 3);
            expectValue("A10", 0, ValueType.Number, 3);
            expectValue("A11", 0, ValueType.Number, 3);
            expectValue("A12", 0, ValueType.Number, 4);
        });
    });

    describe("SUM", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= SUM()",
                A2: "= SUM(1)",
                A3: "= SUM(1, 2)",
                A4: "= SUM(1, 2, 3)",

                A5: "= 1",
                A6: "= 2",
                A7: "= 3",
                A8: "= SUM(A5, A6, A7)",
                A9: "= SUM(A5:A7)",
                A10: "= SUM(A5:A6, A7)",
                A11: "= SUM(A5, A6:A7)",
                A12: "= SUM(A5:A7, 4)",
            });

            expectValue("A1", 0, ValueType.Number, 0);
            expectValue("A2", 0, ValueType.Number, 1);
            expectValue("A3", 0, ValueType.Number, 3);
            expectValue("A4", 0, ValueType.Number, 6);

            expectValue("A8", 0, ValueType.Number, 6);
            expectValue("A9", 0, ValueType.Number, 6);
            expectValue("A10", 0, ValueType.Number, 6);
            expectValue("A11", 0, ValueType.Number, 6);
            expectValue("A12", 0, ValueType.Number, 10);
        });
    });

    describe("PRODUCT", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= PRODUCT()",
                A2: "= PRODUCT(3)",
                A3: "= PRODUCT(3, 4)",
                A4: "= PRODUCT(3, 4, 5)",

                A5: "= 3",
                A6: "= 4",
                A7: "= 5",
                A8: "= PRODUCT(A5, A6, A7)",
                A9: "= PRODUCT(A5:A7)",
                A10: "= PRODUCT(A5:A6, A7)",
                A11: "= PRODUCT(A5, A6:A7)",
                A12: "= PRODUCT(A5:A7, 6)",
            });

            expectValue("A1", 0, ValueType.Number, 0);
            expectValue("A2", 0, ValueType.Number, 3);
            expectValue("A3", 0, ValueType.Number, 12);
            expectValue("A4", 0, ValueType.Number, 60);

            expectValue("A8", 0, ValueType.Number, 60);
            expectValue("A9", 0, ValueType.Number, 60);
            expectValue("A10", 0, ValueType.Number, 60);
            expectValue("A11", 0, ValueType.Number, 60);
            expectValue("A12", 0, ValueType.Number, 360);
        });
    });

    describe("AVERAGE", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= AVERAGE()",
                A2: "= AVERAGE(1)",
                A3: "= AVERAGE(1, 2)",
                A4: "= AVERAGE(1, 1, 1, 2)",

                A5: "= 1",
                A6: "= 1",
                A7: "= 1",
                A8: "= 2",
                A9: "= AVERAGE(A5, A6, A7, A8)",
                A10: "= AVERAGE(A5:A8)",
                A11: "= AVERAGE(A5:A7, A8)",
                A12: "= AVERAGE(A5, A6:A8)",
                A13: "= AVERAGE(A5:A8, 5)",
            });

            expectValue("A1", 0, ValueType.Number, 0);
            expectValue("A2", 0, ValueType.Number, 1);
            expectValue("A3", 0, ValueType.Number, 1.5);
            expectValue("A4", 0, ValueType.Number, 1.25);

            expectValue("A9", 0, ValueType.Number, 1.25);
            expectValue("A10", 0, ValueType.Number, 1.25);
            expectValue("A11", 0, ValueType.Number, 1.25);
            expectValue("A12", 0, ValueType.Number, 1.25);
            expectValue("A13", 0, ValueType.Number, 2);
        });
    });

    describe("COUNT", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= 1",
                A2: "= TRUE",
                A3: '= "HELLO"',
                A4: "= 2",
                A5: "= OR(TRUE, FALSE)",

                A6: "= COUNT(A1, A2, A3, A4, A5)",
                A7: "= COUNT(A1:A5)",
                A8: "= COUNT(A1:A3, A4:A5)",
                A9: "= COUNT(A1:A2, A3, A4:A5)",
            });

            expectValue("A6", 0, ValueType.Number, 2);
            expectValue("A7", 0, ValueType.Number, 2);
            expectValue("A8", 0, ValueType.Number, 2);
            expectValue("A9", 0, ValueType.Number, 2);
        });
    });

    describe("COUNTIF", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= 1",
                A2: "= TRUE",
                A3: '= "hello"',
                A4: "= 1",
                A5: "= TRUE",

                A6: "= COUNTIF(A1:A5, 1)",
                A7: "= COUNTIF(A1:A5, TRUE)",
                A8: '= COUNTIF(A1:A5, "hello")',

                A9: "= COUNTIF(A1:A5, 2)",
                A10: "= COUNTIF(A1:A5, FALSE)",
                A11: '= COUNTIF(A1:A5, "hi")',
            });

            expectValue("A6", 0, ValueType.Number, 2);
            expectValue("A7", 0, ValueType.Number, 2);
            expectValue("A8", 0, ValueType.Number, 1);
            expectValue("A9", 0, ValueType.Number, 0);
            expectValue("A10", 0, ValueType.Number, 0);
            expectValue("A11", 0, ValueType.Number, 0);
        });
    });

    describe("IF", () => {
        it.each(IF)('should evaluate IF "$formula"', ({ formula, result }) => {
            initAndRun({
                A1: formula,
            });
            expectValue("A1", 0, result.type, result.value);
        });
    });

    describe("AND", () => {
        it.each(AND)(
            'should evaluate AND "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("OR", () => {
        it.each(OR)('should evaluate OR "$formula"', ({ formula, result }) => {
            initAndRun({
                A1: formula,
            });
            expectValue("A1", 0, result.type, result.value);
        });
    });

    describe("INDEX", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: '= "A"',
                A2: '= "B"',
                A3: '= "C"',
                A4: '= "D"',
                A5: '= "E"',

                A6: "= INDEX(A1:A5, 0)",
                A7: "= INDEX(A1:A5, 1)",
                A8: "= INDEX(A1:A5, 2)",
                A9: "= INDEX(A1:A5, 3)",
                A10: "= INDEX(A1:A5, 4)",
            });

            expectValue("A6", 0, ValueType.String, "A");
            expectValue("A7", 0, ValueType.String, "B");
            expectValue("A8", 0, ValueType.String, "C");
            expectValue("A9", 0, ValueType.String, "D");
            expectValue("A10", 0, ValueType.String, "E");
        });
    });

    describe("MATCH", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: '= "A"',
                A2: '= "B"',
                A3: '= "C"',
                A4: '= "D"',
                A5: '= "E"',

                A6: '= MATCH("A", A1:A5)',
                A7: '= MATCH("B", A1:A5)',
                A8: '= MATCH("C", A1:A5)',
                A9: '= MATCH("D", A1:A5)',
                A10: '= MATCH("E", A1:A5)',
            });

            expectValue("A6", 0, ValueType.Number, 0);
            expectValue("A7", 0, ValueType.Number, 1);
            expectValue("A8", 0, ValueType.Number, 2);
            expectValue("A9", 0, ValueType.Number, 3);
            expectValue("A10", 0, ValueType.Number, 4);
        });
    });

    describe("CONCAT", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: '= CONCAT("Hello", "World")',
                A2: '= CONCAT("Hello", "World", "!")',
                A3: '= CONCAT("Hello", "World", "!", "!")',
            });

            expectValue("A1", 0, ValueType.String, "HelloWorld");
            expectValue("A2", 0, ValueType.String, "HelloWorld!");
            expectValue("A3", 0, ValueType.String, "HelloWorld!!");
        });
    });

    describe("LEFT", () => {
        it.each(LEFT)(
            'should evaluate LEFT "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("RIGHT", () => {
        it.each(RIGHT)(
            'should evaluate RIGHT "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("MID", () => {
        it.each(MID)(
            'should evaluate MID "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("LEN", () => {
        it.each(LEN)(
            'should evaluate LEN "$formula"',
            ({ formula, result }) => {
                initAndRun({
                    A1: formula,
                });
                expectValue("A1", 0, result.type, result.value);
            },
        );
    });

    describe("STEP", () => {
        it("should evaluate correctly", () => {
            initAndRun(
                {
                    B2: "= STEP()",
                },
                10,
                (step: number) => {
                    expectValue("B2", step, ValueType.Number, step + 1);
                },
            );
        });
    });
});
