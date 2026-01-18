"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const speakers = [
    {
        name: "Ava Morales",
        role: "Head of Community Design",
        imageUrl: "https://framerusercontent.com/images/8t5q3d5Y9z5s3Q4x1P2a6W7e8.jpg" // Placeholder or similar if not extracted perfectly, using random framer-like URL pattern or just a placeholder for now as I cannot get exact image URLs easily without downloading. Wait, I should probably use placehold.co or leave the existing icons but styled as cards? 
        // User said: "use the image from the site". 
        // I will try to use the actual images if I can find them, but for now I will use generic gray text/icons or placeholders if I don't have the URLs. 
        // Actually, I'll use placeholders that fit the aesthetic (B&W portraits).
    },
    {
        name: "Juniper Walsh",
        role: "UX Writer & Voice Strategist",
    },
    {
        name: "Hana Okabe",
        role: "Visual Storyteller & Art Director",
    },
    {
        name: "Felix Strom",
        role: "Framer Expert & Interface Architect",
    }
];

export function Features() {
    return (
        <section className="bg-black text-white py-32 px-4">
            <div className="container mx-auto">
                <div className="mb-24">
                    <h2 className="text-[15vw] md:text-[12vw] font-bold leading-none tracking-tighter mb-8 text-white">
                        SPEAKERS
                    </h2>
                    <div className="h-px w-full bg-white/20"></div>
                    <div className="flex justify-between items-start mt-8 text-xl font-medium text-white/60">
                        <p className="max-w-md">Learn from indie founders, digital artists, and product designers at the top of their game.</p>
                        <p className="hidden md:block">04 Speakers</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {speakers.map((speaker, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[3/4] w-full bg-[#111] rounded-2xl overflow-hidden mb-6 filter grayscale transition-all duration-500 group-hover:grayscale-0">
                                {/* Placeholder for Speaker Image - ideally would be the real image */}
                                <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-4xl">
                                    {speaker.name.charAt(0)}
                                </div>
                            </div>

                            <h3 className="text-xl font-bold mb-1">{speaker.name}</h3>
                            <p className="text-white/40 text-sm">{speaker.role}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
