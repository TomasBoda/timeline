"use client";

import { useCallback, useEffect, useState } from "react";

/** Hook that handles meta key press detection */
export const useMetaKey = () => {
    const [isMetaKeyDown, setIsMetaKeyDown] = useState<boolean>(false);

    const onKeyDown = useCallback((event: KeyboardEvent) => {
        setIsMetaKeyDown(event.metaKey);
    }, []);

    const onKeyUp = useCallback((event: KeyboardEvent) => {
        setIsMetaKeyDown(false);
    }, []);

    useEffect(() => {
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("keyup", onKeyUp);
        };
    }, [onKeyDown, onKeyUp]);

    return { isMetaKeyDown };
};
