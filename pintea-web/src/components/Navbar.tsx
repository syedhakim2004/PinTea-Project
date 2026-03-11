import React, { useEffect, useState } from 'react';

export const Navbar: React.FC = () => {
    const [activeSection, setActiveSection] = useState('home');

    // Smooth scroll handler
    const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            window.scrollTo({
                top: element.offsetTop,
                behavior: 'smooth'
            });
        }
    };

    // Update active section based on scroll position
    useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'menu', 'contact'];
            const scrollPosition = window.scrollY + 100; // Offset for navbar

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const top = element.offsetTop;
                    const height = element.offsetHeight;
                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className="fixed top-0 left-0 w-full z-[1000] flex items-center justify-between px-8 py-4 bg-black border-b border-terracotta-500 shadow-md">
            <div className="flex items-center gap-4">
                <img src="/pin tea logo.png" alt="PinTea Logo" className="w-12 h-12 object-contain filter drop-shadow-glow" />
                <span className="text-2xl font-black tracking-widest text-white mt-1">
                    PIN<span className="text-terracotta-500">TEA</span>
                </span>
            </div>

            <div className="flex gap-8 text-sm font-semibold tracking-widest uppercase">
                {['home', 'menu', 'contact'].map((section) => (
                    <a
                        key={section}
                        href={`#${section}`}
                        onClick={(e) => handleScrollTo(e, section)}
                        className={`relative transition-colors hover:text-white ${activeSection === section
                                ? 'text-white after:content-[""] after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:bg-white after:shadow-glow-terracotta'
                                : 'text-gray-400'
                            }`}
                    >
                        {section}
                    </a>
                ))}
            </div>
        </nav>
    );
};
