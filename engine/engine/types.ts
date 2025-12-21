import { CellId } from "@/screens/spreadsheet/spreadsheet.model";
import { Expression, TimeReference } from "../parser";

export interface ErrorCell {
    cellId: CellId;
    error: string;
}

export interface ParsedFormula {
    expression: Expression;
    currDependencies: Set<CellId>;
    prevDependencies: Set<CellId>;
}

export interface ParsedCell {
    cellId: CellId;
    default?: ParsedFormula;
    primary: ParsedFormula;
}

export type DependencyGraph = Map<CellId, Set<CellId>>;

export interface CellTimeReference {
    cellId: CellId;
    expression: Expression;
    time?: TimeReference;
}

export type ReferenceMap = Map<CellId, CellTimeReference[]>;

export enum CellState {
    Constant = "Constant",
    Stateless = "Stateless",
    Stateful = "Stateful",
}

export type StateMap = Map<CellId, CellState>;

export type PrevMap = Map<CellId, number>;
