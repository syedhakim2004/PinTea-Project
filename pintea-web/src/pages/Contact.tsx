import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Instagram, Music, Twitter } from 'lucide-react'; // Music as TikTok substitute

export const Contact: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo(containerRef.current,
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 1, delay: 0.2 }
        );

        if (formRef.current) {
            tl.fromTo(formRef.current.children,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
                "-=0.5"
            );
        }
    }, []);

    return (
        <section id="contact" className="min-h-[80vh] pt-32 pb-20 px-6 max-w-4xl mx-auto flex flex-col justify-center relative z-10 w-full bg-black">
            <div ref={containerRef} className="text-center mb-16">
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase mb-4 text-terracotta-500">Contact</h1>
                <p className="text-xl font-light text-gray-400">Get in touch. We don't bite.</p>
            </div>

            <form ref={formRef} className="flex flex-col gap-8 w-full max-w-2xl mx-auto mb-20" onSubmit={(e) => e.preventDefault()}>
                <div className="relative group">
                    <input
                        type="text"
                        placeholder="Name"
                        className="w-full bg-transparent border-b-2 border-white/20 px-4 py-4 text-lg font-medium text-white placeholder-white/40 focus:outline-none focus:border-terracotta-500 transition-colors duration-300 peer group-focus-within:shadow-glow-terracotta"
                    />
                </div>

                <div className="relative group">
                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full bg-transparent border-b-2 border-white/20 px-4 py-4 text-lg font-medium text-white placeholder-white/40 focus:outline-none focus:border-terracotta-500 transition-colors duration-300 peer group-focus-within:shadow-glow-terracotta"
                    />
                </div>

                <div className="relative group">
                    <textarea
                        placeholder="Message"
                        rows={4}
                        className="w-full bg-transparent border-b-2 border-white/20 px-4 py-4 text-lg font-medium text-white placeholder-white/40 focus:outline-none focus:border-terracotta-500 transition-colors duration-300 peer resize-none group-focus-within:shadow-glow-terracotta"
                    ></textarea>
                </div>

                <button
                    className="mt-8 self-center px-12 py-4 bg-terracotta-500 text-white font-bold text-lg rounded-full hover:bg-terracotta-600 hover:shadow-glow-terracotta transition-all duration-300 uppercase tracking-widest active:scale-95"
                >
                    Send
                </button>
            </form>

            <footer className="flex justify-center gap-12 mt-auto pb-8 border-t border-white/10 pt-16">
                <a href="#" className="text-white/60 hover:text-terracotta-500 hover:drop-shadow-glow transition-all duration-300 hover:-translate-y-2">
                    <Instagram size={32} />
                </a>
                <a href="#" className="text-white/60 hover:text-terracotta-500 hover:drop-shadow-glow transition-all duration-300 hover:-translate-y-2">
                    <Music size={32} /> {/* Using Music icon as TikTok vibe */}
                </a>
                <a href="#" className="text-white/60 hover:text-terracotta-500 hover:drop-shadow-glow transition-all duration-300 hover:-translate-y-2">
                    <Twitter size={32} />
                </a>
            </footer>
        </section>
    );
};
