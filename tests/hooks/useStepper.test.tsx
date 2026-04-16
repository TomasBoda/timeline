import { StepperProvider, useStepper } from "@/hooks/engine/useStepper";
import { act, renderHook } from "@testing-library/react";
import { ReactNode } from "react";

describe("useStepper", () => {
    const wrapper = ({ children }: { children: ReactNode }) => {
        return <StepperProvider>{children}</StepperProvider>;
    };

    it("should return the initial step", () => {
        const { result } = renderHook(() => useStepper(), { wrapper });
        expect(result.current.step).toBe(0);
    });

    it("should increment/decrement the step when next/prev is called", () => {
        const { result } = renderHook(() => useStepper(), { wrapper });

        act(() => result.current.next());
        expect(result.current.step).toBe(1);

        act(() => result.current.next());
        act(() => result.current.next());
        expect(result.current.step).toBe(3);

        act(() => result.current.prev());
        expect(result.current.step).toBe(2);

        act(() => result.current.prev());
        act(() => result.current.prev());
        expect(result.current.step).toBe(0);
    });

    it("should not go below 0 when prev is called", () => {
        const { result } = renderHook(() => useStepper(), { wrapper });

        act(() => result.current.next());
        act(() => result.current.next());
        expect(result.current.step).toBe(2);

        act(() => result.current.prev());
        act(() => result.current.prev());
        expect(result.current.step).toBe(0);

        act(() => result.current.prev());
        expect(result.current.step).toBe(0);

        act(() => result.current.prev());
        act(() => result.current.prev());
        expect(result.current.step).toBe(0);
    });

    it("should play the stepper", () => {
        const { result } = renderHook(() => useStepper(), { wrapper });

        jest.useFakeTimers();

        expect(result.current.isPlaying).toBe(false);
        act(() => result.current.play());
        expect(result.current.isPlaying).toBe(true);
        act(() => jest.advanceTimersByTime(250));
        expect(result.current.isPlaying).toBe(true);
        expect(result.current.step).toBe(10);
        expect(result.current.isPlaying).toBe(true);
    });

    it("should pause the stepper", () => {
        const { result } = renderHook(() => useStepper(), { wrapper });

        jest.useFakeTimers();

        expect(result.current.isPlaying).toBe(false);
        act(() => result.current.play());
        expect(result.current.isPlaying).toBe(true);
        act(() => jest.advanceTimersByTime(100));
        expect(result.current.isPlaying).toBe(true);
        expect(result.current.step).toBe(4);
        expect(result.current.isPlaying).toBe(true);
        act(() => jest.advanceTimersByTime(100));
        expect(result.current.isPlaying).toBe(true);
        expect(result.current.step).toBe(8);
        expect(result.current.isPlaying).toBe(true);
        act(() => result.current.pause());
        expect(result.current.isPlaying).toBe(false);
        act(() => jest.advanceTimersByTime(100));
        expect(result.current.isPlaying).toBe(false);
        expect(result.current.step).toBe(8);
        expect(result.current.isPlaying).toBe(false);
    });

    it("should stop the stepper", () => {
        const { result } = renderHook(() => useStepper(), { wrapper });

        jest.useFakeTimers();

        expect(result.current.isPlaying).toBe(false);
        act(() => result.current.play());
        expect(result.current.isPlaying).toBe(true);
        act(() => jest.advanceTimersByTime(100));
        expect(result.current.isPlaying).toBe(true);
        expect(result.current.step).toBe(4);
        expect(result.current.isPlaying).toBe(true);
        act(() => jest.advanceTimersByTime(100));
        expect(result.current.isPlaying).toBe(true);
        expect(result.current.step).toBe(8);
        expect(result.current.isPlaying).toBe(true);
        act(() => result.current.stop());
        expect(result.current.isPlaying).toBe(false);
        expect(result.current.step).toBe(0);
        expect(result.current.isPlaying).toBe(false);
        act(() => jest.advanceTimersByTime(100));
        expect(result.current.isPlaying).toBe(false);
        expect(result.current.step).toBe(0);
        expect(result.current.isPlaying).toBe(false);
    });
});
