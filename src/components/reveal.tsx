import { ReactNode, useRef } from "react";
import { useIsVisible } from "@/helpers/useIsVisible";
import { cn } from "@/lib/utils";

interface RevealProps {
    children: ReactNode;
    className?: string;
}

/** Fades its children in the first time they scroll into view. */
export default function Reveal({ children, className }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isVisible = useIsVisible(ref);

    return (
        <div
            ref={ref}
            className={cn(
                "motion-safe:transition motion-safe:duration-500 motion-safe:ease-out",
                !isVisible && "motion-safe:translate-y-4 motion-safe:opacity-0",
                className
            )}
        >
            {children}
        </div>
    );
}
