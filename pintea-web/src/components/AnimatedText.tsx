import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface AnimatedTextProps {
    mainText: string;
    subText: string;
    benefits: string[];
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ mainText, subText, benefits }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const mainTextRef = useRef<HTMLHeadingElement>(null);
    const subTextRef = useRef<HTMLParagraphElement>(null);
    const benefitsRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.5 });

        // Animate Main Text (split into words visually or just fade in up)
        if (mainTextRef.current) {
            tl.fromTo(
                mainTextRef.current,
                { y: 100, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.2 }
            );
        }

        if (subTextRef.current) {
            tl.fromTo(
                subTextRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 },
                "-=0.6" // overlap with previous animation
            );
        }

        // Add a delay specifically for the benefits list to sync up with the assembly "hitting the bottle"
        if (benefitsRef.current && benefitsRef.current.children) {
            tl.fromTo(
                benefitsRef.current.children,
                { x: 50, opacity: 0 }, // Changed from -50 to 50 since it's aligned to the right now
                { x: 0, opacity: 1, duration: 0.8, stagger: 0.3 },
                "+=1.0" // Add 1 seconds wait before triggering the list animation
            );
        }

        return () => {
            tl.kill();
        };
    }, []);

    return (
        <div className="absolute right-0 top-0 h-full w-full md:w-3/5 lg:w-1/2 z-0 flex items-center pr-8 md:pr-16 lg:pr-24 pl-12 pointer-events-none">
            <div ref={containerRef} className="relative z-10 flex flex-col items-end justify-center w-full text-right mt-16 pointer-events-auto">
                <h1
                    ref={mainTextRef}
                    className="text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white drop-shadow-md mb-6 max-w-2xl"
                >
                    {mainText.split(' ').map((word, i) => (
                        <span key={i} className={word === "REFRESHMENT" ? "text-terracotta-500" : ""}>
                            {word}{" "}
                        </span>
                    ))}
                </h1>

                <p
                    ref={subTextRef}
                    className="text-lg md:text-xl font-medium max-w-xl mb-12 text-gray-100 drop-shadow-sm"
                >
                    {subText}
                </p>

                <ul
                    ref={benefitsRef}
                    className="flex flex-col gap-4 text-base md:text-lg font-bold tracking-wide items-end text-white"
                >
                    {benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-3 drop-shadow-md">
                            <span>{benefit}</span>
                            <span className="flex-shrink-0 w-3 h-3 rounded-full bg-terracotta-500 shadow-sm"></span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};
