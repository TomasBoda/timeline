import { LambdasProvider, useLambdas } from "@/hooks/spreadsheet/useLambdas";
import { act, renderHook } from "@testing-library/react";
import { ReactNode } from "react";

describe("useLambdas", () => {
    const wrapper = ({ children }: { children: ReactNode }) => {
        return <LambdasProvider>{children}</LambdasProvider>;
    };

    it("should return the initial step", () => {
        const { result } = renderHook(() => useLambdas(), { wrapper });
        expect(result.current.lambdas.size).toBe(0);
    });

    it("should create a lambda", () => {
        const { result } = renderHook(() => useLambdas(), { wrapper });

        act(() => {
            result.current.create({
                identifier: "LAMBDA_1",
                args: ["x"],
                body: "x + x",
            });
        });

        expect(result.current.lambdas.size).toBe(1);

        act(() => {
            result.current.create({
                identifier: "LAMBDA_2",
                args: ["x"],
                body: "x * x",
            });
        });

        expect(result.current.lambdas.size).toBe(2);
    });

    it("should remove a lambda", () => {
        const { result } = renderHook(() => useLambdas(), { wrapper });

        act(() =>
            result.current.create({
                identifier: "LAMBDA_1",
                args: ["x"],
                body: "x + x",
            }),
        );
        act(() =>
            result.current.create({
                identifier: "LAMBDA_2",
                args: ["x"],
                body: "x * x",
            }),
        );
        expect(result.current.lambdas.size).toBe(2);

        act(() => result.current.remove("LAMBDA_1"));
        expect(result.current.lambdas.size).toBe(1);

        act(() => result.current.remove("LAMBDA_2"));
        expect(result.current.lambdas.size).toBe(0);
    });
});
