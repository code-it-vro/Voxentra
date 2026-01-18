"use client";

import { motion } from "framer-motion";

export default function FeaturesSection() {
  const features = [
    {
      icon: "🎙️",
      title: "Real-Time Voice AI",
      description: "Engage in natural conversations with advanced AI personas. Receive instant feedback on tone, pacing, and clarity.",
      gradient: "from-blue-500/20 to-violet-500/20"
    },
    {
      icon: "📊",
      title: "Performance Analytics",
      description: "Track every metric that matters. From word choice to emotional intelligence, measure your growth with precision.",
      gradient: "from-violet-500/20 to-purple-500/20"
    },
    {
      icon: "⚡",
      title: "Structured Training",
      description: "Purpose-built scenarios designed by conversation experts. Practice what matters, master what counts.",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: "🎯",
      title: "Custom AI Personas",
      description: "Train with AI personas tailored to your industry. Sales, support, leadership - we've got you covered.",
      gradient: "from-cyan-500/20 to-blue-500/20"
    },
    {
      icon: "🔒",
      title: "Enterprise Security",
      description: "SOC 2 compliant with end-to-end encryption. Your conversations stay private and protected.",
      gradient: "from-emerald-500/20 to-teal-500/20"
    },
    {
      icon: "👥",
      title: "Team Management",
      description: "Onboard your entire team with ease. Track progress, set goals, and celebrate wins together.",
      gradient: "from-orange-500/20 to-red-500/20"
    }
  ];

  return (
    <section id="features" className="relative bg-[#050505] px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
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

        {/* Feature Cards Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
            >
              <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} ring-1 ring-white/10 transition-all duration-300 group-hover:scale-110 group-hover:ring-white/20 text-3xl`}>
                {feature.icon}
              </div>
              <h3 className="mb-3 text-xl font-bold tracking-tight text-white">
                {feature.title}
              </h3>
              <p className="leading-relaxed text-white/60">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}