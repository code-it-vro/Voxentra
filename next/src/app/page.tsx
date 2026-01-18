"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import VoxentraScroll from "~/components/VoxentraScroll";
import { useEffect, useState } from "react";

/* ---------------- WRAPPER ---------------- */

function VoxentraScrollWrapper() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => {
      setShow(true);
    });
  }, []);

  if (!show) {
    return (
      <div className="relative h-screen bg-[#050505] flex items-center justify-center">
        <p className="font-mono text-sm tracking-wider text-white/40">
          Loading Experience...
        </p>
      </div>
    );
  }

  return <VoxentraScroll />;
}

/* ---------------- PAGE ---------------- */

export default function Home() {
  return (
    <main className="relative overflow-x-hidden bg-[#050505]">
      {/* Navigation - Fixed on top */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600">
              <span className="text-lg font-bold text-white">V</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Voxentra<span className="text-blue-400">.ai</span>
            </span>
          </Link>

          {/* Nav Links */}
          <div className="hidden items-center gap-8 md:flex">
            <Link href="#features" className="text-sm text-white/60 transition-colors hover:text-white">
              Features
            </Link>
            <Link href="#pricing" className="text-sm text-white/60 transition-colors hover:text-white">
              Pricing
            </Link>
            <Link href="#about" className="text-sm text-white/60 transition-colors hover:text-white">
              About
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
            <button className="hidden text-sm font-medium text-white/80 transition-colors hover:text-white sm:block">
              Sign In
            </button>
            <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-gray-900 transition-all hover:bg-gray-100">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Scrollytelling Section */}
      <section aria-label="Voxentra AI Conversation Training Hero" className="relative">
        <VoxentraScrollWrapper />
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 bg-[#050505] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              Enterprise-Grade Features
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-white/60">
              Everything you need to transform your team's communication skills
            </p>
          </motion.div>

          {/* Feature grid remains unchanged */}
          {/* (your existing feature cards continue here exactly as before) */}
        </div>
      </section>

      {/* CTA, Footer etc. remain unchanged */}
    </main>
  );
}
