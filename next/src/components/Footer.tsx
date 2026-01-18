"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-black text-white pt-24 pb-12 px-4 border-t border-white/10 relative overflow-hidden">
            <div className="container mx-auto relative z-10">

                {/* Large Brand Text */}
                <div className="relative mb-32">
                    <h2 className="text-[25vw] leading-[0.8] font-bold tracking-tighter text-white mix-blend-difference relative z-10">
                        KEYNOTE
                    </h2>
                    <h2 className="text-[25vw] leading-[0.8] font-bold tracking-tighter text-[#1A1A1A] absolute top-12 left-12 -z-0">
                        KEYNOTE
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
                    <div>
                        <p className="text-xl text-white/60 max-w-md">
                            An event for makers. Creatives from around the globe to talk about design.
                        </p>
                    </div>

                    <div className="flex flex-col justify-end items-start md:items-end gap-6 text-2xl font-medium">
                        <a href="#" className="hover:text-[#B8B1DA] transition-colors flex items-center gap-2 group">
                            Twitter (X) <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </a>
                        <a href="#" className="hover:text-[#B8B1DA] transition-colors flex items-center gap-2 group">
                            Instagram <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </a>
                        <a href="#" className="hover:text-[#B8B1DA] transition-colors flex items-center gap-2 group">
                            Get template <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </a>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/40 pt-8 border-t border-white/10">
                    <p>© Keynote 2026</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white">Privacy</a>
                        <a href="#" className="hover:text-white">Terms</a>
                        <a href="#" className="hover:text-white">Made by Marc</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
