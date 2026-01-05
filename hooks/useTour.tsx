import { useOnborda } from "onborda";

export const useTour = () => {
    const onboarda = useOnborda();

    const isVisible = onboarda.isOnbordaVisible;

    const start = () => {
        onboarda.startOnborda("tour");
    };

    const stop = () => {
        onboarda.closeOnborda();
    };

    return { isVisible, start, stop };
};
