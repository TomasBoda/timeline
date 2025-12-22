"use client";

import { Engine } from "@/engine/engine";
import { Expression, Parser } from "@/engine/parser";
import { Runtime, ValueType } from "@/engine/runtime";
import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { SpreadsheetUtils } from "@/screens/spreadsheet/spreadsheet.utils";
import {
    createContext,
    ReactNode,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import { useAliases } from "./useAliases";
import { useLambdas } from "./useLambdas";
import { useSimulation } from "./useSimulation";
import { useSpreadsheet } from "./useSpreadsheet";
import { useStepper } from "./useStepper";
import { useTimelapse } from "./useTimelapse";

type EngineContextType = {
    reevaluate: () => void;
    evaluate: (step: number) => void;
};

const EngineContext = createContext<EngineContextType | undefined>(undefined);

export const EngineProvider = ({ children }: { children: ReactNode }) => {
    const spreadsheet = useSpreadsheet();
    const stepper = useStepper();
    const timelapse = useTimelapse();
    const simulation = useSimulation();
    const aliases = useAliases();
    const lambdas = useLambdas();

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

    const checkResetCondition = () => {
        if (!stepper.isPlaying) return;

        const { resetCondition } = simulation;
        if (!resetCondition || resetCondition.trim() === "") return;

        const formula = SpreadsheetUtils.parseFormula(resetCondition).primary;
        if (!formula) return;

        let expression: Expression;

        try {
            expression = new Parser(aliases.aliases, lambdas.lambdas).parse(
                formula,
            ).expression;
        } catch (error) {
            console.warn(error);
            return;
        }

        const value = new Runtime().run(
            expression,
            stepper.step,
            timelapse.timelapse,
        );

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

        try {
            expression = new Parser(aliases.aliases, lambdas.lambdas).parse(
                formula,
            ).expression;
        } catch (error) {
            console.warn(error);
            return;
        }

        const value = new Runtime().run(
            expression,
            stepper.step,
            timelapse.timelapse,
        );

        if (value.type === ValueType.Boolean && value.value) {
            stepper.pause();
        }
    };

    const evaluate = (step: number) => {
        const cells = Object.keys(spreadsheet.data) as CellId[];

        const newTimelapse = Engine.evaluate({
            cells,
            timelapse: timelapse.timelapse,
            step,
            aliases: aliases.aliases,
            lambdas: lambdas.lambdas,
            powerMode: simulation.powerMode,
            keyPress,
            keyHold,
        });

        setKeyPress(undefined);

        if (!newTimelapse) return;

        timelapse.setTimelapse(newTimelapse);

        checkResetCondition();
        checkStopCondition();
    };

    const reevaluate = () => {
        const cells = Object.keys(spreadsheet.data) as CellId[];

        const newTimelapse = Engine.evaluate({
            cells,
            timelapse: new Map(),
            step: 0,
            aliases: aliases.aliases,
            lambdas: lambdas.lambdas,
            powerMode: simulation.powerMode,
        });

        if (!newTimelapse) return;

        timelapse.setTimelapse(newTimelapse);
        stepper.setStep(0);
    };

    const values = { reevaluate, evaluate };

    return (
        <EngineContext.Provider value={values}>
            {children}
        </EngineContext.Provider>
    );
};

export const useEngine = () => {
    const context = useContext(EngineContext);

    if (!context) {
        throw new Error("useEngine must be used within a EngineContext");
    }

    return context;
};
