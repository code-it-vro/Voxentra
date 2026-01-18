"use client";

import { motion } from "framer-motion";

export function Ticker() {
    const tickerItems = [
        "Join us live in Amsterdam",
        "✦",
        "Early bird tickets now available",
        "✦",
        "Limited seats available",
        "✦",
        "Join us live in Amsterdam",
        "✦",
        "Early bird tickets now available",
        "✦",
        "Limited seats available",
        "✦"
    ];

    return (
        <div className="flex overflow-hidden whitespace-nowrap bg-black py-3 border-b border-white/10 relative z-50">
            <motion.div
                className="flex min-w-full gap-8"
                animate={{ x: "-100%" }}
                transition={{
                    repeat: Infinity,
                    duration: 25,
                    ease: "linear",
                }}
            >
                {[...Array(2)].map((_, i) => (
                    <div key={i} className="flex gap-8">
                        {tickerItems.map((item, index) => (
                            <span key={index} className="text-sm font-medium uppercase tracking-wider text-white/70">
                                {item}
                            </span>
                        ))}
                    </div>
                ))}
            </motion.div>
            <motion.div
                className="flex min-w-full gap-8 absolute top-3 left-full"
                animate={{ x: "-100%" }}
                transition={{
                    repeat: Infinity,
                    duration: 25,
                    ease: "linear",
                }}
            >
                {[...Array(2)].map((_, i) => (
                    <div key={i} className="flex gap-8">
                        {tickerItems.map((item, index) => (
                            <span key={index} className="text-sm font-medium uppercase tracking-wider text-white/70">
                                {item}
                            </span>
                        ))}
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
