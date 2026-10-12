import { DEFAULT_SHEET } from "@/core/constants";
import { AliasesProvider, useAliases } from "@/hooks/spreadsheet/useAliases";
import { act, renderHook } from "@testing-library/react";
import { ReactNode } from "react";

describe("useAliases", () => {
    const wrapper = ({ children }: { children: ReactNode }) => {
        return <AliasesProvider>{children}</AliasesProvider>;
    };

    it("should return the initial step", () => {
        const { result } = renderHook(() => useAliases(), { wrapper });
        expect(result.current.aliases.size).toBe(0);
    });

    it("should create an alias", () => {
        const { result } = renderHook(() => useAliases(), { wrapper });

        act(() => {
            result.current.create("ALIAS_1", `${DEFAULT_SHEET}!A1`);
        });

        expect(result.current.aliases.size).toBe(1);
        expect(result.current.aliases.get("ALIAS_1")).toBe(
            `${DEFAULT_SHEET}!A1`,
        );

        act(() => {
            result.current.create("ALIAS_2", `${DEFAULT_SHEET}!B2`);
        });

        expect(result.current.aliases.size).toBe(2);
        expect(result.current.aliases.get("ALIAS_2")).toBe(
            `${DEFAULT_SHEET}!B2`,
        );
    });

    it("should remove an alias", () => {
        const { result } = renderHook(() => useAliases(), { wrapper });

        act(() => result.current.create("ALIAS_1", `${DEFAULT_SHEET}!A1`));
        act(() => result.current.create("ALIAS_2", `${DEFAULT_SHEET}!B2`));

        expect(result.current.aliases.size).toBe(2);
        expect(result.current.aliases.get("ALIAS_1")).toBe(
            `${DEFAULT_SHEET}!A1`,
        );
        expect(result.current.aliases.get("ALIAS_2")).toBe(
            `${DEFAULT_SHEET}!B2`,
        );

        act(() => result.current.remove("ALIAS_1"));

        expect(result.current.aliases.size).toBe(1);
        expect(result.current.aliases.get("ALIAS_1")).not.toBeDefined();
        expect(result.current.aliases.get("ALIAS_2")).toBe(
            `${DEFAULT_SHEET}!B2`,
        );

        act(() => result.current.remove("ALIAS_2"));

        expect(result.current.aliases.size).toBe(0);
        expect(result.current.aliases.get("ALIAS_1")).not.toBeDefined();
        expect(result.current.aliases.get("ALIAS_2")).not.toBeDefined();
    });
});
