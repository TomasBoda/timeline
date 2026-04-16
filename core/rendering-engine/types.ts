import { CellData } from "@/hooks/engine/useCellData";
import { ComponentProps, ReactNode } from "react";

/** Type representing horizontal and vertical scroll position inside the spreadsheet container */
export interface Scroll {
    x: number;
    y: number;
}

export type RenderCell = (cell: CellData) => ReactNode;

export type OnMouseDown = ComponentProps<"div">["onMouseDown"];
export type OnMouseMove = ComponentProps<"div">["onMouseMove"];
export type OnMouseUp = ComponentProps<"div">["onMouseUp"];

export type OnKeyDown = ComponentProps<"div">["onKeyDown"];
