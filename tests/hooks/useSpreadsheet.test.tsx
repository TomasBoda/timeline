import {
    SpreadsheetProvider,
    useSpreadsheet,
} from "@/hooks/engine/useSpreadsheet";
import { GENERIC_CELL } from "@/screens/spreadsheet/spreadsheet.constants";
import { SpreadsheetData } from "@/screens/spreadsheet/spreadsheet.data";
import { act, renderHook } from "@testing-library/react";
import { ReactNode } from "react";

describe("useSpreadsheet", () => {
    const wrapper = ({ children }: { children: ReactNode }) => {
        return <SpreadsheetProvider>{children}</SpreadsheetProvider>;
    };

    it("should return the initial step", () => {
        const { result } = renderHook(() => useSpreadsheet(), { wrapper });
        expect(result.current.initialized).toBe(true);
        expect(result.current.data).toEqual({});
    });

    it("should update data when SpreadsheetData emits changes", () => {
        const { result } = renderHook(() => useSpreadsheet(), { wrapper });
        expect(result.current.initialized).toBe(true);
        expect(result.current.data).toEqual({});

        act(() => {
            SpreadsheetData.update("A1", { formula: "Hello, World!" });
        });

        expect(Object.keys(result.current.data).length).toBe(1);
        expect(result.current.data["A1"]).toBeDefined();
        expect(result.current.data["A1"]?.formula).toBe("Hello, World!");

        act(() => {
            SpreadsheetData.update("B2", { formula: "= 10 + 5" });
        });

        expect(Object.keys(result.current.data).length).toBe(2);
        expect(result.current.data["B2"]).toBeDefined();
        expect(result.current.data["B2"]?.formula).toBe("= 10 + 5");

        act(() => {
            SpreadsheetData.update("B2", { formula: "" });
        });

        expect(Object.keys(result.current.data).length).toBe(1);
        expect(result.current.data["B2"]).not.toBeDefined();
    });

    it("should reset data when SpreadsheetData.reset is called", () => {
        const { result } = renderHook(() => useSpreadsheet(), { wrapper });
        expect(result.current.initialized).toBe(true);
        expect(result.current.data).toEqual({});

        act(() => {
            SpreadsheetData.update("A1", { formula: "Hello, World!" });
        });

        expect(Object.keys(result.current.data).length).toBe(1);
        expect(result.current.data["A1"]).toBeDefined();
        expect(result.current.data["A1"]?.formula).toBe("Hello, World!");

        act(() => {
            SpreadsheetData.reset();
        });

        expect(Object.keys(result.current.data).length).toBe(0);
        expect(result.current.data).toEqual({});
    });

    it("should override data when SpreadsheetData.setData is called", () => {
        const { result } = renderHook(() => useSpreadsheet(), { wrapper });
        expect(result.current.initialized).toBe(true);
        expect(result.current.data).toEqual({});

        act(() => {
            SpreadsheetData.setData({
                A1: { ...GENERIC_CELL, formula: "Hello, World!" },
                B2: { ...GENERIC_CELL, formula: "= 10 + 5" },
            });
        });

        expect(Object.keys(result.current.data).length).toBe(2);

        expect(result.current.data["A1"]).toBeDefined();
        expect(result.current.data["A1"]?.formula).toBe("Hello, World!");

        expect(result.current.data["B2"]).toBeDefined();
        expect(result.current.data["B2"]?.formula).toBe("= 10 + 5");
    });
});
