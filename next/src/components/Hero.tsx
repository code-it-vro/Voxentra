"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Parallax effects
    const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const imageY = useTransform(scrollYProgress, [0, 1], [0, 50]);

    return (
        <section ref={containerRef} className="relative min-h-screen w-full overflow-hidden bg-[#B8B1DA] text-black">
            <div className="container mx-auto px-4 h-full flex flex-col pt-24 pb-12 relative z-10 min-h-screen">

                {/* Navigation / Top Bar */}
                <div className="flex justify-between items-start mb-12">
                    <div className="flex gap-12 font-bold text-sm tracking-wide">
                        <span>KEYNOTE</span>
                        <span>01/02.07 2026</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-black rounded-full animate-pulse"></span>
                        <span className="text-sm font-bold tracking-wide">AMSTERDAM</span>
                    </div>
                </div>

                {/* Main Content Area with Layering */}
                <div className="relative flex-1 flex flex-col justify-center items-center mt-12 md:mt-0">

                    {/* Layer 1: Behind Text */}
                    <motion.div
                        style={{ y: textY }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-full text-center pointer-events-none"
                    >
                        <h1 className="text-[23vw] font-bold leading-none tracking-tighter opacity-100 text-[#A59CC8] mix-blend-multiply">
                            OFFSCREEN
                        </h1>
                    </motion.div>

                    {/* Layer 2: Image */}
                    <motion.div
                        style={{ y: imageY }}
                        className="relative z-10 w-full max-w-[85vh] aspect-[3/4] md:aspect-square flex items-end justify-center"
                    >
                        <div className="relative w-full h-full">
                            <Image
                                src="https://framerusercontent.com/images/KvpAqfCYtBvZN24HH2mt7XuJgkc.png"
                                alt="Hero Portrait"
                                fill
                                className="object-contain object-bottom"
                                priority
                            />

                            {/* Gradient at bottom to blend if needed, though reference is cut-out */}
                            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#B8B1DA] to-transparent"></div>
                        </div>
                    </motion.div>

                    {/* Layer 3: Foreground Text Overlay */}
                    <div className="absolute bottom-12 left-0 w-full z-20 flex flex-col md:flex-row justify-between items-end px-4 md:px-0">
                        <div className="max-w-md mb-8 md:mb-0">
                            <p className="text-xl md:text-2xl font-medium leading-tight mb-8">
                                Refining the dialogue between humans and computers.
                            </p>
                            <button className="group relative inline-flex items-center gap-3 bg-black text-white px-8 py-4 rounded-full text-lg font-semibold overflow-hidden transition-all hover:bg-black/80">
                                <span className="relative z-10">Get template</span>
                                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </button>
                        </div>

                        {/* Floating Badge */}
                        <div className="hidden md:block">
                            <div className="w-32 h-32 rounded-full bg-black text-white flex items-center justify-center p-4 text-center text-xs font-bold uppercase rotate-12 hover:rotate-0 transition-transform cursor-pointer">
                                Live Event <br /> 2026
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
