import { useOnborda } from "onborda";

/** Hook that manages the tour of the application */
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
