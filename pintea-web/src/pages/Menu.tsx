import React, { useRef, useEffect } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';
import { gsap } from 'gsap';

const menuItems = [
    { id: 1, name: 'Strawberry Splash', desc: 'Fresh strawberries, mint, and green tea.', price: '$5.99' },
    { id: 2, name: 'Citrus Burst', desc: 'Orange, lemon, and a hint of ginger.', price: '$4.99' },
    { id: 3, name: 'Tropical Mango', desc: 'Mango puree with passionfruit.', price: '$6.49' },
    { id: 4, name: 'Berry Antioxidant', desc: 'Blueberry, raspberry, and acai.', price: '$6.99' },
    { id: 5, name: 'Matcha Vitality', desc: 'Premium matcha with almond milk.', price: '$5.50' },
    { id: 6, name: 'Classic Peach', desc: 'Cold brewed black tea with white peach.', price: '$4.50' },
];

const MenuItem: React.FC<{ item: typeof menuItems[0], index: number }> = ({ item, index }) => {
    const magneticRef = useMagnetic();
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.fromTo(cardRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.8, delay: index * 0.1, ease: 'power3.out' }
        );
    }, [index]);

    return (
        <div ref={cardRef} className="h-full w-full">
            <div
                ref={magneticRef}
                className="glass-panel p-8 h-full flex flex-col justify-between cursor-pointer group"
            >
                <div>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-terracotta-500 transition-colors">{item.name}</h3>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">{item.desc}</p>
                </div>
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/10">
                    <span className="text-xl font-bold">{item.price}</span>
                    <button className="px-4 py-2 rounded-full border border-terracotta-500 text-terracotta-500 text-sm hover:bg-terracotta-500 hover:text-white transition-colors">
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export const Menu: React.FC = () => {
    return (
        <section id="menu" className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto relative z-10 w-full bg-black">
            <h1 className="text-5xl md:text-7xl font-black mb-16 underline decoration-terracotta-500 underline-offset-8 decoration-4">Our Menu</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                {menuItems.map((item, index) => (
                    <MenuItem key={item.id} item={item} index={index} />
                ))}
            </div>
        </section>
    );
};
