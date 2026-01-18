"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import VoxentraScroll from "~/components/VoxentraScroll";
import FeaturesSection from "~/components/FeaturesSection";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden bg-[#050505]">
      {/* Navigation - Fixed on top */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-xl border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600">
                <span className="text-base font-bold text-white">V</span>
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Voxentra<span className="text-blue-400">.ai</span>
              </span>
            </Link>

            {/* Nav Links */}
            <div className="hidden items-center gap-1 md:flex">
              <Link href="#features" className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                Features
              </Link>
              <Link href="#use-cases" className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                Use Cases
              </Link>
              <Link href="#pricing" className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                Pricing
              </Link>
              <Link href="#resources" className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                Resources
              </Link>
              <Link href="#about" className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                About
              </Link>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-center gap-3">
              <button className="hidden sm:block px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors">
                Sign In
              </button>
              <button className="px-5 py-2 text-sm font-semibold text-gray-900 bg-white rounded-full hover:bg-gray-100 transition-all">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Scrollytelling Section */}
      <section aria-label="Voxentra AI Conversation Training Hero" className="relative">
        <VoxentraScroll />
      </section>

      {/* Features Section */}
      <FeaturesSection />

      {/* CTA Section */}
      <section className="relative z-10 bg-[#050505] px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Ready to Transform Your Conversations?
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/60 md:text-xl">
            Join enterprise teams already using Voxentra.ai to elevate their communication skills.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-blue-500 to-violet-500 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/40">
              <span className="relative z-10">Start Free Trial</span>
              <svg className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-white/40 hover:bg-white/5">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Watch Demo
            </button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-[#050505] px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600">
                  <span className="text-lg font-bold text-white">V</span>
                </div>
                <span className="text-xl font-bold tracking-tight text-white">
                  Voxentra<span className="text-blue-400">.ai</span>
                </span>
              </div>
              <p className="text-sm text-white/40">
                Enterprise AI Conversation Training Platform
              </p>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">Product</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Enterprise</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">Company</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">About</Link></li>
                <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Careers</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Privacy</Link></li>
                <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Terms</Link></li>
                <li><Link href="#" className="text-sm text-white/40 hover:text-white transition-colors">Security</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/5 pt-8 text-center">
            <p className="text-sm text-white/40">
              © 2026 Voxentra.ai. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}