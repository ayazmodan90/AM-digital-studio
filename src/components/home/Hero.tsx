"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Layers3,
  Sparkles,
  Zap,
  Globe,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const solutions = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Modern & responsive websites",
    color: "text-violet-400",
    bg: "bg-violet-500/15",
  },
  {
    icon: Layers3,
    title: "Custom Software",
    desc: "Scalable business solutions",
    color: "text-blue-400",
    bg: "bg-blue-500/15",
  },
  {
    icon: Zap,
    title: "Digital Automation",
    desc: "Smart tools & integrations",
    color: "text-cyan-400",
    bg: "bg-cyan-500/15",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#08080d] px-5 py-20 text-white md:py-28 lg:py-36"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 top-0 -z-10 h-96 w-96 rounded-full bg-violet-600/25 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            <Sparkles size={16} />
            AM Digital Studio
          </div>

          <h1 className="text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            We Build
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Digital
              <br />
              Experiences
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
            We create premium websites, custom software,
            e-commerce platforms and smart digital solutions
            that help your business grow online.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 px-7 py-4 font-semibold shadow-lg shadow-violet-600/20 transition hover:scale-105"
            >
              Start a Project
              <ArrowRight
                size={20}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/#portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-4 font-semibold transition hover:bg-white/10"
            >
              View Projects
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* Availability */}
          <div className="mt-8 flex items-center gap-2 text-sm text-gray-400">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-400" />
            Available for freelance projects
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-violet-600/20 to-blue-500/20 blur-2xl" />

          <div className="relative rounded-3xl border border-white/10 bg-[#11111b]/90 p-5 shadow-2xl backdrop-blur-xl md:p-8">

            {/* Window Header */}
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <Globe
                size={19}
                className="text-gray-400"
              />
            </div>

            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
                Our Expertise
              </p>

              <h2 className="mt-2 text-2xl font-bold">
                Digital Solutions
              </h2>
            </div>

            {/* Solution Cards */}
            <div className="space-y-4">
              {solutions.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + index * 0.15,
                  }}
                  whileHover={{ y: -4 }}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-violet-500/40"
                >
                  <div
                    className={`rounded-xl p-3 ${item.bg} ${item.color}`}
                  >
                    <item.icon size={27} />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-400">
                      {item.desc}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-gray-500"
                  />
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-gray-400">
              <CheckCircle2
                size={18}
                className="text-green-400"
              />
              Built for your business
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}