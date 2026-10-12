"use client";

import { SpreadsheetData } from "@/core/data";
import { BuildContext, Engine, GRAPH } from "@/core/spreadsheet-engine/engine";
import { Expression, Parser } from "@/core/spreadsheet-engine/parser";
import {
    DataContext,
    Runtime,
    Value,
    ValueType,
} from "@/core/spreadsheet-engine/runtime";
import { SheetCellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import { useAliases } from "../spreadsheet/useAliases";
import { useLambdas } from "../spreadsheet/useLambdas";
import { useSimulation } from "../spreadsheet/useSimulation";
import { useStepper } from "./useStepper";

export type Values = DataContext;

interface UseSimulationConditionsProps {
    values: Values;
}

const useSimulationConditions = ({ values }: UseSimulationConditionsProps) => {
    const stepper = useStepper();
    const simulation = useSimulation();
    const aliases = useAliases();
    const lambdas = useLambdas();

    /** Conditions reference cells of the first sheet unless the sheet is specified */
    const createConditionParser = () => {
        const sheets = SpreadsheetData.getSheets();
        return new Parser(aliases.aliases, lambdas.lambdas, sheets[0], sheets);
    };

    const checkResetCondition = () => {
        if (!stepper.isPlaying) return;

        const { resetCondition } = simulation;
        if (!resetCondition || resetCondition.trim() === "") return;

        const formula = SpreadsheetUtils.parseFormula(resetCondition).primary;
        if (!formula) return;

        let expression: Expression;

        const parser = createConditionParser();

        try {
            expression = parser.parse(formula).expression;
        } catch (error) {
            console.warn(error);
            return;
        }

        const value = new Runtime().run(expression, stepper.step, values);

        if (value.type === ValueType.Boolean && value.value) {
            stepper.stop();
            stepper.setStep(0);
            stepper.play();
        }
    };

    const checkStopCondition = () => {
        if (!stepper.isPlaying) return;

        const { stopCondition } = simulation;
        if (!stopCondition || stopCondition.trim() === "") return;

        const formula = SpreadsheetUtils.parseFormula(stopCondition).primary;
        if (!formula) return;

        let expression: Expression;

        const parser = createConditionParser();

        try {
            expression = parser.parse(formula).expression;
        } catch (error) {
            console.warn(error);
            return;
        }

        const value = new Runtime().run(expression, stepper.step, values);

        if (value.type === ValueType.Boolean && value.value) {
            stepper.pause();
        }
    };

    const checkAllConditions = () => {
        checkResetCondition();
        checkStopCondition();
    };

    return {
        stop: { check: checkStopCondition },
        reset: { check: checkResetCondition },
        all: { check: checkAllConditions },
    };
};

const useRuntimeKeys = () => {
    const stepper = useStepper();

    const [keyPress, setKeyPress] = useState<string>();
    const [keyHold, setKeyHold] = useState<string>();

    const keysDown = useRef<Set<string>>(new Set());

    const onKeyDown = useCallback(
        (event: KeyboardEvent) => {
            if (!stepper.isPlaying) return;

            const pressedKey = event.key;

            if (keysDown.current.has(pressedKey)) {
                return;
            }

            keysDown.current.add(pressedKey);
            event.preventDefault();
            event.stopPropagation();
            setKeyPress(pressedKey);
            setKeyHold(pressedKey);
        },
        [stepper.isPlaying],
    );

    const onKeyUp = useCallback(
        (event: KeyboardEvent) => {
            if (!stepper.isPlaying) return;

            const releasedKey = event.key;
            keysDown.current.delete(releasedKey);

            if (keyPress === releasedKey) {
                setKeyPress(undefined);
            }

            if (keyHold === releasedKey) {
                setKeyHold(undefined);
            }
        },
        [stepper.isPlaying, keyPress, keyHold],
    );

    useEffect(() => {
        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("keyup", onKeyUp);

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("keyup", onKeyUp);
        };
    }, [onKeyDown, onKeyUp]);

    return { keyPress, keyHold, setKeyPress, setKeyHold };
};

type RunFunction = () => void;
type BuildFunction = (cells: SheetCellId[]) => void;
type RebuildFunction = (context?: Partial<BuildContext>) => void;
type GetFunction = (cellId: SheetCellId, step: number) => Value | undefined;

type EngineContextType = {
    run: RunFunction;
    build: BuildFunction;
    rebuild: RebuildFunction;
    get: GetFunction;
    values: Values;
};

const EngineContext = createContext<EngineContextType | undefined>(undefined);

export const EngineProvider = ({ children }: { children: ReactNode }) => {
    const stepper = useStepper();
    const aliases = useAliases();
    const lambdas = useLambdas();

    const [values, setValues] = useState<Values>(new Map());

    const { keyPress, keyHold, setKeyPress } = useRuntimeKeys();
    const conditions = useSimulationConditions({ values });

    /** Returns the current build context (sheets are always read from the latest spreadsheet data) */
    const getBuildContext = (): BuildContext => ({
        aliases: aliases.aliases,
        lambdas: lambdas.lambdas,
        sheets: SpreadsheetData.getSheets(),
    });

    /**
     * Builds the given cells and inserts them into the dependency graph
     * @param cells sheet-qualified IDs of the cells to build
     */
    const build: BuildFunction = (cells: SheetCellId[]) => {
        const newValues = Engine.build(cells, stepper.step, getBuildContext(), {
            keyPress,
            keyHold,
        });
        setValues(newValues);
        setKeyPress(undefined);
    };

    /**
     * Clears the dependency graph and builds all spreadsheet cells from scratch
     * (e.g. after a sheet is created, renamed or removed)
     * @param context overrides of the build context (e.g. aliases that were just updated)
     */
    const rebuild: RebuildFunction = (context?: Partial<BuildContext>) => {
        const cells = Object.keys(SpreadsheetData.getData()) as SheetCellId[];
        const newValues = Engine.rebuild(
            cells,
            stepper.step,
            { ...getBuildContext(), ...context },
            { keyPress, keyHold },
        );
        setValues(newValues);
        setKeyPress(undefined);
    };

    /** Runs a single step of the simulation */
    const run: RunFunction = () => {
        const newValues = Engine.run(stepper.step, { keyPress, keyHold });
        setValues(newValues);
        setKeyPress(undefined);

        conditions.all.check();
    };

    /**
     * Returns the value of a specific cell at a specific time step
     * @param cellId sheet-qualified ID of the cell to return
     * @param step time step to return the value of
     */
    const get: GetFunction = useCallback(
        (cellId: SheetCellId, step: number): Value | undefined => {
            const type = GRAPH.get(cellId)?.type;
            if (!type) return undefined;

            switch (type) {
                case "constant":
                    return (
                        values.get(cellId)?.values[1] ??
                        values.get(cellId)?.values[0] ??
                        undefined
                    );
                case "stateful":
                    return values.get(cellId)?.values[step] ?? undefined;
            }
        },
        [values],
    );

    useEffect(() => {
        run();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stepper.step]);

    const context = { run, build, rebuild, get, values };

    return (
        <EngineContext.Provider value={context}>
            {children}
        </EngineContext.Provider>
    );
};

/** Hook that manages and controls the simulation spreadsheet engine */
export const useEngine = () => {
    const context = useContext(EngineContext);

    if (!context) {
        throw new Error("useEngine must be used within a EngineContext");
    }

    return context;
};
