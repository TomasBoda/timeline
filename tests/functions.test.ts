import { Processor } from "@/engine/processor";
import { Timelapse, ValueType } from "@/engine/runtime";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";

describe("Functions", () => {
    type SpreadsheetState = Record<CellId, string>;

    let cells: CellId[] = [];
    let timelapse: Timelapse = new Map();

    const reset = () => {
        cells = [];
        timelapse = new Map();
        SpreadsheetData.reset();
    };

    const initAndRun = (
        state: SpreadsheetState,
        steps = 1,
        callback?: (step: number) => void,
    ) => {
        reset();

        for (const [key, value] of Object.entries(state)) {
            const cellId = key as CellId;
            const formula = value as string;
            SpreadsheetData.update(cellId, { formula });
            cells.push(cellId);
        }

        for (let step = 0; step < steps; step++) {
            timelapse = Processor.process({
                cells,
                timelapse,
                step,
                datasets: new Map(),
                aliases: new Map(),
                powerMode: false,
                keyPress: undefined,
                keyHold: undefined,
            });
            callback?.(step);
        }
    };

    const getValue = (cellId: CellId, step = 0) => {
        const value = timelapse.get(cellId);
        if (!value) return undefined;

        const state = Processor.getStateMap().get(cellId);
        if (!state) return undefined;

        switch (state) {
            case Processor.CellState.Constant:
                return value.get(1) ?? value.get(0);
            case Processor.CellState.Stateless:
            case Processor.CellState.Stateful:
                return value.get(step);
        }
    };

    const expectValue = (
        cellId: CellId,
        step = 0,
        type: ValueType,
        value?: any,
    ) => {
        const actual = getValue(cellId, step);
        expect(actual).toBeDefined();
        expect(actual!.type).toBe(type);

        if (value) {
            expect(actual!.value).toBe(value);
        }
    };

    const expectError = (cellId: CellId, step = 0, error?: string) => {
        expect(timelapse.get(cellId)?.get(step)?.type).toBe(ValueType.Error);

        if (error) {
            expect(timelapse.get(cellId)?.get(step)?.value).toBe(error);
        }
    };

    beforeEach(() => {
        reset();
    });

    describe("ABS", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= ABS(1.234)",
                A2: "= ABS(-5.678)",
                A3: "= ABS(0)",
                A4: "= -1.234",
                A5: "= A4",
                A6: "= ABS(A5)",
            });

            expectValue("A1", 0, ValueType.Number, 1.234);
            expectValue("A2", 0, ValueType.Number, 5.678);
            expectValue("A3", 0, ValueType.Number, 0);
            expectValue("A6", 0, ValueType.Number, 1.234);
        });
    });

    describe("FLOOR", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= FLOOR(1.0001)",
                A2: "= FLOOR(1.9999)",
                A3: "= FLOOR(-1.0001)",
                A4: "= FLOOR(-1.9999)",
                A5: "= FLOOR(0)",
            });

            expectValue("A1", 0, ValueType.Number, 1);
            expectValue("A2", 0, ValueType.Number, 1);
            expectValue("A3", 0, ValueType.Number, -2);
            expectValue("A4", 0, ValueType.Number, -2);
            expectValue("A5", 0, ValueType.Number, 0);
        });
    });

    describe("CEILING", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= CEILING(1.0001)",
                A2: "= CEILING(1.9999)",
                A3: "= CEILING(-1.0001)",
                A4: "= CEILING(-1.9999)",
                A5: "= CEILING(0)",
            });

            expectValue("A1", 0, ValueType.Number, 2);
            expectValue("A2", 0, ValueType.Number, 2);
            expectValue("A3", 0, ValueType.Number, -1);
            expectValue("A4", 0, ValueType.Number, -1);
            expectValue("A5", 0, ValueType.Number, 0);
        });
    });

    describe("POWER", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= POWER(0, 3)",
                A2: "= POWER(1, 3)",
                A3: "= POWER(2, 3)",
                A4: "= POWER(3, 3)",
                A5: "= POWER(4, 3)",

                A6: "= POWER(-0, 3)",
                A7: "= POWER(-1, 3)",
                A8: "= POWER(-2, 3)",
                A9: "= POWER(-3, 3)",
                A10: "= POWER(-4, 3)",

                A11: "= POWER(0, -3)",
                A12: "= POWER(1, -3)",
                A13: "= POWER(2, -3)",
                A14: "= POWER(3, -3)",
                A15: "= POWER(4, -3)",

                A16: "= POWER(-0, -3)",
                A17: "= POWER(-1, -3)",
                A18: "= POWER(-2, -3)",
                A19: "= POWER(-3, -3)",
                A20: "= POWER(-4, -3)",

                A21: "= POWER(0, 0)",
                A22: "= POWER(1, 0)",
                A23: "= POWER(2, 0)",
                A24: "= POWER(3, 0)",
                A25: "= POWER(4, 0)",

                A26: "= POWER(-0, 0)",
                A27: "= POWER(-1, 0)",
                A28: "= POWER(-2, 0)",
                A29: "= POWER(-3, 0)",
                A30: "= POWER(-4, 0)",
            });

            expectValue("A1", 0, ValueType.Number, 0);
            expectValue("A2", 0, ValueType.Number, 1);
            expectValue("A3", 0, ValueType.Number, 8);
            expectValue("A4", 0, ValueType.Number, 27);
            expectValue("A5", 0, ValueType.Number, 64);

            expectValue("A6", 0, ValueType.Number, 0);
            expectValue("A7", 0, ValueType.Number, -1);
            expectValue("A8", 0, ValueType.Number, -8);
            expectValue("A9", 0, ValueType.Number, -27);
            expectValue("A10", 0, ValueType.Number, -64);

            expectValue("A11", 0, ValueType.Number, 0);
            expectValue("A12", 0, ValueType.Number, 1);
            expectValue("A13", 0, ValueType.Number, 1 / 8);
            expectValue("A14", 0, ValueType.Number, 1 / 27);
            expectValue("A15", 0, ValueType.Number, 1 / 64);

            expectValue("A16", 0, ValueType.Number, 0);
            expectValue("A17", 0, ValueType.Number, -1);
            expectValue("A18", 0, ValueType.Number, -1 / 8);
            expectValue("A19", 0, ValueType.Number, -1 / 27);
            expectValue("A20", 0, ValueType.Number, -1 / 64);

            expectValue("A21", 0, ValueType.Number, 1);
            expectValue("A22", 0, ValueType.Number, 1);
            expectValue("A23", 0, ValueType.Number, 1);
            expectValue("A24", 0, ValueType.Number, 1);
            expectValue("A25", 0, ValueType.Number, 1);

            expectValue("A26", 0, ValueType.Number, 1);
            expectValue("A27", 0, ValueType.Number, 1);
            expectValue("A28", 0, ValueType.Number, 1);
            expectValue("A29", 0, ValueType.Number, 1);
            expectValue("A30", 0, ValueType.Number, 1);
        });
    });

    describe("PI", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= PI()",
            });

            expectValue("A1", 0, ValueType.Number, Math.PI);
        });
    });

    describe("SIN", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= SIN(0)",
                A2: "= SIN(45)",
                A3: "= SIN(90)",
                A4: "= SIN(180)",
                A5: "= SIN(360)",
            });

            expectValue("A1", 0, ValueType.Number, 0);
            expectValue("A2", 0, ValueType.Number, Math.sin(45));
            expectValue("A3", 0, ValueType.Number, Math.sin(90));
            expectValue("A4", 0, ValueType.Number, Math.sin(180));
            expectValue("A5", 0, ValueType.Number, Math.sin(360));
        });
    });

    describe("COS", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= COS(0)",
                A2: "= COS(45)",
                A3: "= COS(90)",
                A4: "= COS(180)",
                A5: "= COS(360)",
            });

            expectValue("A1", 0, ValueType.Number, 0);
            expectValue("A2", 0, ValueType.Number, Math.cos(45));
            expectValue("A3", 0, ValueType.Number, Math.cos(90));
            expectValue("A4", 0, ValueType.Number, Math.cos(180));
            expectValue("A5", 0, ValueType.Number, Math.cos(360));
        });
    });

    describe("TAN", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= TAN(0)",
                A2: "= TAN(45)",
                A3: "= TAN(90)",
                A4: "= TAN(180)",
                A5: "= TAN(360)",
            });

            expectValue("A1", 0, ValueType.Number, 0);
            expectValue("A2", 0, ValueType.Number, Math.tan(45));
            expectValue("A3", 0, ValueType.Number, Math.tan(90));
            expectValue("A4", 0, ValueType.Number, Math.tan(180));
            expectValue("A5", 0, ValueType.Number, Math.tan(360));
        });
    });

    describe("RADIANS", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= RADIANS(0)",
                A2: "= RADIANS(45)",
                A3: "= RADIANS(90)",
                A4: "= RADIANS(180)",
                A5: "= RADIANS(360)",
            });

            expectValue("A1", 0, ValueType.Number, 0);
            expectValue("A2", 0, ValueType.Number, Math.PI / 4);
            expectValue("A3", 0, ValueType.Number, Math.PI / 2);
            expectValue("A4", 0, ValueType.Number, Math.PI);
            expectValue("A5", 0, ValueType.Number, Math.PI * 2);
        });
    });

    describe("LOG", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= LOG(10)",
                A2: "= LOG(100)",
                A3: "= LOG(1000)",
                A4: "= LOG(10000)",
                A5: "= LOG(100000)",
            });

            expectValue("A1", 0, ValueType.Number, Math.log(10));
            expectValue("A2", 0, ValueType.Number, Math.log(100));
            expectValue("A3", 0, ValueType.Number, Math.log(1000));
            expectValue("A4", 0, ValueType.Number, Math.log(10000));
            expectValue("A5", 0, ValueType.Number, Math.log(100000));
        });
    });

    describe("EXP", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= EXP(1)",
                A2: "= EXP(2)",
                A3: "= EXP(3)",
                A4: "= EXP(4)",
                A5: "= EXP(5)",
            });

            expectValue("A1", 0, ValueType.Number, Math.exp(1));
            expectValue("A2", 0, ValueType.Number, Math.exp(2));
            expectValue("A3", 0, ValueType.Number, Math.exp(3));
            expectValue("A4", 0, ValueType.Number, Math.exp(4));
            expectValue("A5", 0, ValueType.Number, Math.exp(5));
        });
    });

    describe("SQRT", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= SQRT(1)",
                A2: "= SQRT(2)",
                A3: "= SQRT(3)",
                A4: "= SQRT(4)",
                A5: "= SQRT(5)",

                A6: "= SQRT(-1)",
            });

            expectValue("A1", 0, ValueType.Number, Math.sqrt(1));
            expectValue("A2", 0, ValueType.Number, Math.sqrt(2));
            expectValue("A3", 0, ValueType.Number, Math.sqrt(3));
            expectValue("A4", 0, ValueType.Number, Math.sqrt(4));
            expectValue("A5", 0, ValueType.Number, Math.sqrt(5));

            expectValue("A6", 0, ValueType.Error);
        });
    });

    describe("ROUND", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= ROUND(1.234, 0)",
                A2: "= ROUND(1.234, 1)",
                A3: "= ROUND(1.234, 2)",
                A4: "= ROUND(1.234, 3)",
                A5: "= ROUND(1.234, -1)",
                A6: "= ROUND(1.234, -2)",
                A7: "= ROUND(1.234, -3)",
            });

            expectValue("A1", 0, ValueType.Number, 1);
            expectValue("A2", 0, ValueType.Number, 1.2);
            expectValue("A3", 0, ValueType.Number, 1.23);
            expectValue("A4", 0, ValueType.Number, 1.234);
            expectValue("A5", 0, ValueType.Number, 1);
            expectValue("A6", 0, ValueType.Number, 1);
            expectValue("A7", 0, ValueType.Number, 1);
        });
    });

    describe("NORM", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= NORM()",
            });

            expectValue("A1", 0, ValueType.Number);
        });
    });

    describe("RAND", () => {
        it("should evaluate correctly", () => {
            const randValue = 0.123;
            const randMock = jest.fn(() => randValue);
            jest.spyOn(Math, "random").mockImplementation(randMock);

            initAndRun({
                A1: "= RAND()",
            });

            expect(randMock).toHaveBeenCalledTimes(1);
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

            expect(randMock).toHaveBeenCalledTimes(1);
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

            expect(choiceMock).toHaveBeenCalledTimes(1);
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
        it("should evaluate correctly", () => {
            initAndRun({
                A1: '= IF(TRUE, "yes", "no")',
                A2: '= IF(FALSE, "yes", "no")',
                A3: '= IF(1 > 2, "yes", "no")',
                A4: '= IF(1 < 2, "yes", "no")',
            });

            expectValue("A1", 0, ValueType.String, "yes");
            expectValue("A2", 0, ValueType.String, "no");
            expectValue("A3", 0, ValueType.String, "no");
            expectValue("A4", 0, ValueType.String, "yes");
        });
    });

    describe("AND", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= AND(TRUE, TRUE)",
                A2: "= AND(TRUE, FALSE)",
                A3: "= AND(FALSE, TRUE)",
                A4: "= AND(FALSE, FALSE)",
            });

            expectValue("A1", 0, ValueType.Boolean, true);
            expectValue("A2", 0, ValueType.Boolean, false);
            expectValue("A3", 0, ValueType.Boolean, false);
            expectValue("A4", 0, ValueType.Boolean, false);
        });
    });

    describe("OR", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: "= OR(TRUE, TRUE)",
                A2: "= OR(TRUE, FALSE)",
                A3: "= OR(FALSE, TRUE)",
                A4: "= OR(FALSE, FALSE)",
            });

            expectValue("A1", 0, ValueType.Boolean, true);
            expectValue("A2", 0, ValueType.Boolean, true);
            expectValue("A3", 0, ValueType.Boolean, true);
            expectValue("A4", 0, ValueType.Boolean, false);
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
        it("should evaluate correctly", () => {
            initAndRun({
                A1: '= LEFT("hello", 0)',
                A2: '= LEFT("hello", 1)',
                A3: '= LEFT("hello", 2)',
                A4: '= LEFT("hello", 3)',
                A5: '= LEFT("hello", 4)',
                A6: '= LEFT("hello", 5)',
                A7: '= LEFT("hello", 6)',
                A8: '= LEFT("hello", 7)',
            });

            expectValue("A1", 0, ValueType.String, "");
            expectValue("A2", 0, ValueType.String, "h");
            expectValue("A3", 0, ValueType.String, "he");
            expectValue("A4", 0, ValueType.String, "hel");
            expectValue("A5", 0, ValueType.String, "hell");
            expectValue("A6", 0, ValueType.String, "hello");
            expectValue("A7", 0, ValueType.String, "hello");
            expectValue("A8", 0, ValueType.String, "hello");
        });
    });

    describe("RIGHT", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: '= RIGHT("hello", 0)',
                A2: '= RIGHT("hello", 1)',
                A3: '= RIGHT("hello", 2)',
                A4: '= RIGHT("hello", 3)',
                A5: '= RIGHT("hello", 4)',
                A6: '= RIGHT("hello", 5)',
                A7: '= RIGHT("hello", 6)',
                A8: '= RIGHT("hello", 7)',
            });

            expectValue("A1", 0, ValueType.String, "");
            expectValue("A2", 0, ValueType.String, "o");
            expectValue("A3", 0, ValueType.String, "lo");
            expectValue("A4", 0, ValueType.String, "llo");
            expectValue("A5", 0, ValueType.String, "ello");
            expectValue("A6", 0, ValueType.String, "hello");
            expectValue("A7", 0, ValueType.String, "hello");
            expectValue("A8", 0, ValueType.String, "hello");
        });
    });

    describe("MID", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: '= MID("hello", 0, 0)',
                A2: '= MID("hello", 1, 1)',
                A3: '= MID("hello", 2, 2)',
            });

            expectValue("A1", 0, ValueType.String, "hello");
            expectValue("A2", 0, ValueType.String, "ell");
            expectValue("A3", 0, ValueType.String, "l");
        });
    });

    describe("LEN", () => {
        it("should evaluate correctly", () => {
            initAndRun({
                A1: '= LEN("yes")',
                A2: '= LEN("no")',
                A3: '= LEN("hello")',
                A4: '= LEN("")',
            });

            expectValue("A1", 0, ValueType.Number, 3);
            expectValue("A2", 0, ValueType.Number, 2);
            expectValue("A3", 0, ValueType.Number, 5);
            expectValue("A4", 0, ValueType.Number, 0);
        });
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
