import React, { useRef, useEffect } from 'react';
import { HeroCanvas } from '../components/HeroCanvas';
import { AnimatedText } from '../components/AnimatedText';
import { ArrowDown } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Home: React.FC = () => {
    const arrowRef = useRef<HTMLDivElement>(null);
    const textContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Arrow Bounce Animation
        gsap.to(arrowRef.current, {
            y: 10,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
            duration: 1
        });

        // Scroll Fade Out Animation for the Text overlay
        if (textContainerRef.current) {
            gsap.to(textContainerRef.current, {
                opacity: 0,
                y: -50,
                scrollTrigger: {
                    trigger: "#home",
                    start: "top top",
                    end: "bottom center",
                    scrub: true,
                }
            });
        }
    }, []);

    return (
        <section id="home" className="relative w-full h-screen overflow-hidden bg-black pt-20">
            {/* Video Section Container */}
            <div className="relative w-full h-full">
                {/* Background Interactive Canvas */}
                <HeroCanvas />

                {/* Foreground Content */}
                <div ref={textContainerRef} className="absolute inset-0 flex flex-col justify-between pt-16 pb-12 z-10 pointer-events-none">
                    <div className="pointer-events-auto w-full h-full">
                        <AnimatedText
                            mainText="VITAMIN PACKED REFRESHMENT"
                            subText="Powered by fresh orange and strawberry to boost immunity and energy."
                            benefits={["Rich in Vitamin C", "Natural Energy", "Antioxidant Boost"]}
                        />
                    </div>

                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opactiy-80 pointer-events-auto">
                        <span className="text-xs uppercase tracking-[0.3em] text-gray-400">Scroll to explore</span>
                        <div ref={arrowRef} className="text-terracotta-500">
                            <ArrowDown className="w-6 h-6" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
