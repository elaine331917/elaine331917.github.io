import { RefObject, useEffect, useState } from "react";

/** True once the element has entered the viewport. It never goes back to false. */
export function useIsVisible(ref: RefObject<HTMLElement>) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { rootMargin: "0px 0px -10% 0px" });

        observer.observe(element);
        return () => observer.disconnect();
    }, [ref]);

    return isVisible;
}
