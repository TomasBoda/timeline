"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface EnterAnimationProps {
    className?: string;
    children?: React.ReactNode;
    delay?: number;
}

/**
 * Renders an enter animation of the provided `children`
 */
export const EnterAnimation = ({
    className,
    children,
    delay = 0,
}: EnterAnimationProps) => {
    const [shouldAnimate, setShouldAnimate] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShouldAnimate(true);
        }, delay * 1000);

        return () => clearTimeout(timer);
    }, [delay]);

    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
                isInView
                    ? shouldAnimate
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.8 }
                    : ""
            }
            transition={{
                duration: 0.4,
                scale: { type: "spring", visualDuration: 0.4, bounce: 0.4 },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};
