import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const useMagnetic = () => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        // Use GSAP's quickTo for high performance tracking
        const xTo = gsap.quickTo(element, "x", { duration: 0.6, ease: "elastic.out(1, 0.3)" });
        const yTo = gsap.quickTo(element, "y", { duration: 0.6, ease: "elastic.out(1, 0.3)" });
        const scaleTo = gsap.quickTo(element, "scale", { duration: 0.4, ease: "power2.out" });

        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const { height, width, left, top } = element.getBoundingClientRect();
            const x = clientX - (left + width / 2);
            const y = clientY - (top + height / 2);

            // We limit the movement to a reasonable range
            xTo(x * 0.35);
            yTo(y * 0.35);
            scaleTo(1.05);
        };

        const handleMouseLeave = () => {
            xTo(0);
            yTo(0);
            scaleTo(1);
        };

        element.addEventListener("mousemove", handleMouseMove);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            element.removeEventListener("mousemove", handleMouseMove);
            element.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return ref;
};
