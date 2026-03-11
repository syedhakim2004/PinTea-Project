import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { preloadImages } from '../utils/preloadImages';

const FRAME_COUNT = 192; // 0 to 191

// Helper to pad numbers with leading zeros (e.g., 001, 042)
const getFramePath = (index: number) => {
    const paddedIndex = index.toString().padStart(3, '0');
    return `/Pin Tea/frame_${paddedIndex}_delay-0.041s.jpg`;
};

interface HeroCanvasProps {
    onLoaded?: () => void;
}

export const HeroCanvas: React.FC<HeroCanvasProps> = ({ onLoaded }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);
    const progressParam = useRef({ frame: 0 });

    // 1. Preload Images
    useEffect(() => {
        preloadImages(FRAME_COUNT, getFramePath)
            .then((loadedImages) => {
                setImages(loadedImages);
                setLoaded(true);
                if (onLoaded) onLoaded();
            })
            .catch((err) => console.error("Error preloading images:", err));
    }, [onLoaded]);

    // 2. Setup Canvas & Animation Loop
    useEffect(() => {
        if (!loaded || images.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        // We assume standard 16:9 ratio for the images, but we will draw them contained/covered
        // based on window size to act like a background.
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            render(progressParam.current.frame);
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        function render(frameIndex: number) {
            if (!ctx || !canvas) return;
            const index = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor(frameIndex)));
            const img = images[index];
            if (!img) return;

            // Draw cover mode (like object-fit: cover)
            const canvasRatio = canvas.width / canvas.height;
            const imgRatio = img.width / img.height;

            let drawWidth = canvas.width;
            let drawHeight = canvas.height;
            let offsetX = 0;
            let offsetY = 0;

            if (canvasRatio > imgRatio) {
                // Canvas is wider than image
                drawHeight = canvas.width / imgRatio;
                offsetY = (canvas.height - drawHeight) / 2;
            } else {
                // Image is wider than canvas
                drawWidth = canvas.height * imgRatio;
                offsetX = (canvas.width - drawWidth) / 2;
            }

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }

        // Creating GSAP timeline to loop through frames
        const timeline = gsap.to(progressParam.current, {
            frame: FRAME_COUNT - 1,
            duration: FRAME_COUNT * 0.041, // 0.041s delay per frame as noted in filenames
            ease: "none",
            repeat: -1, // Loop infinitely
            onUpdate: () => {
                render(progressParam.current.frame);
            }
        });

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            timeline.kill();
        };
    }, [loaded, images]);

    return (
        <div className="absolute inset-0 w-full h-full z-0 bg-gradient-to-br from-[#4A1005] via-terracotta-700 to-terracotta-500 overflow-hidden pointer-events-none">
            {!loaded && (
                <div className="absolute inset-0 z-0">
                    <img src="/Pin Tea/frame_000_delay-0.041s.jpg" alt="Fallback Background" className="w-full h-full object-cover mix-blend-screen opacity-95 saturate-150 contrast-125 brightness-110 drop-shadow-[0_0_40px_rgba(255,200,100,0.5)]" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-10">
                        <div className="w-12 h-12 border-4 border-terracotta-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                </div>
            )}
            <canvas ref={canvasRef} className="w-full h-full mix-blend-screen opacity-95 saturate-150 contrast-125 brightness-110 drop-shadow-[0_0_40px_rgba(255,200,100,0.5)]"></canvas>
        </div>
    );
};
