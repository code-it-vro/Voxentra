"use client";

import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function ScrollSequence() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const imageCount = 40;

            for (let i = 1; i <= imageCount; i++) {
                const img = new Image();
                const paddedIndex = i.toString().padStart(3, '0');
                img.src = `/allFrames/ezgif-frame-${paddedIndex}.jpg`;
                await new Promise((resolve) => {
                    img.onload = resolve;
                    // Don't reject, just skip if fails (or handle error)
                    img.onerror = resolve;
                });
                loadedImages.push(img);
            }
            setImages(loadedImages);
            setIsLoaded(true);
        };

        loadImages();
    }, []);

    // Render to canvas based on scroll
    const renderIndex = useTransform(scrollYProgress, [0, 1], [0, 39]); // Map to 0-39 index

    useMotionValueEvent(renderIndex, "change", (latest) => {
        if (!canvasRef.current || !isLoaded || images.length === 0) return;

        const context = canvasRef.current.getContext("2d");
        if (!context) return;

        const index = Math.min(Math.max(Math.floor(latest), 0), 39);
        const img = images[index];

        if (img) {
            canvasRef.current.width = window.innerWidth;
            canvasRef.current.height = window.innerHeight;

            // Calculate 'cover' fit
            const scale = Math.max(
                canvasRef.current.width / img.width,
                canvasRef.current.height / img.height
            );

            const x = (canvasRef.current.width / 2) - (img.width / 2) * scale;
            const y = (canvasRef.current.height / 2) - (img.height / 2) * scale;

            context.drawImage(img, x, y, img.width * scale, img.height * scale);
        }
    });

    // Initial render needed when loaded
    useEffect(() => {
        if (isLoaded && images.length > 0 && canvasRef.current) {
            const context = canvasRef.current.getContext("2d");
            if (context) {
                const img = images[0];
                if (img) {
                    canvasRef.current.width = window.innerWidth;
                    canvasRef.current.height = window.innerHeight;
                    const scale = Math.max(
                        canvasRef.current.width / img.width,
                        canvasRef.current.height / img.height
                    );
                    const x = (canvasRef.current.width / 2) - (img.width / 2) * scale;
                    const y = (canvasRef.current.height / 2) - (img.height / 2) * scale;
                    context.drawImage(img, x, y, img.width * scale, img.height * scale);
                }
            }
        }
    }, [isLoaded, images]);



    return (
        <div ref={containerRef} className="relative h-[300vh] bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full object-cover"
                />

                {/* Overlay Text for effect */}
                <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none mix-blend-difference text-white">
                    <h2 className="text-[10vw] font-bold tracking-tighter opacity-50">
                        TRAIN
                    </h2>
                </div>
            </div>
        </div>
    );
}
