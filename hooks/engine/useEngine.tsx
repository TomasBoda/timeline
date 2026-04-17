"use client";

import { Engine, GRAPH } from "@/core/spreadsheet-engine/engine";
import { Expression, Parser } from "@/core/spreadsheet-engine/parser";
import {
    DataContext,
    Runtime,
    Value,
    ValueType,
} from "@/core/spreadsheet-engine/runtime";
import { CellId } from "@/core/types";
import { SpreadsheetUtils } from "@/core/utils";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useMemo,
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

    const checkResetCondition = () => {
        if (!stepper.isPlaying) return;

        const { resetCondition } = simulation;
        if (!resetCondition || resetCondition.trim() === "") return;

        const formula = SpreadsheetUtils.parseFormula(resetCondition).primary;
        if (!formula) return;

        let expression: Expression;

        const parser = new Parser(aliases.aliases, lambdas.lambdas);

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

        const parser = new Parser(aliases.aliases, lambdas.lambdas);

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
type BuildFunction = (cells: CellId[]) => void;
type GetFunction = (cellId: CellId, step: number) => Value | undefined;

type EngineContextType = {
    run: RunFunction;
    build: BuildFunction;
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

    /**
     * Builds a single cell and inserts it into the dependency graph
     * @param cellId ID of the cell to build
     */
    const build: BuildFunction = (cells: CellId[]) => {
        const newValues = Engine.build(
            cells,
            stepper.step,
            { aliases: aliases.aliases, lambdas: lambdas.lambdas },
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
     * @param cellId ID of the cell return
     * @param step time step to return the value of
     */
    const get: GetFunction = useCallback(
        (cellId: CellId, step: number): Value | undefined => {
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

    const context = useMemo(() => {
        return { run, build, get, values };
    }, [run, build, get, values]);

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
