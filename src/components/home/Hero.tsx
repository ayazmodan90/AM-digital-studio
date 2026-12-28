"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Layers3,
  Sparkles,
  Zap,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#08080d] px-5 py-24 text-white md:py-32"
    >
      <div className="pointer-events-none absolute -left-32 top-0 -z-10 h-80 w-80 rounded-full bg-violet-600/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[110px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            <Sparkles size={16} />
            Digital Solutions Studio
          </div>

          <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
            We Build{" "}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Digital Experiences
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
            AM Digital Studio creates modern websites,
            custom software, e-commerce platforms and
            intelligent business solutions.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/#quote"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 px-6 py-4 font-semibold transition hover:scale-105"
            >
              Get a Quote <ArrowRight size={19} />
            </Link>

            <Link
              href="/#portfolio"
              className="rounded-xl border border-white/20 px-6 py-4 font-semibold transition hover:bg-white/10"
            >
              Explore Work
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl md:p-8"
        >
          <div className="mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
            <span className="ml-3 text-xs text-gray-400">
              AM Digital Studio
            </span>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: Code2,
                title: "Web Development",
                desc: "Modern & responsive websites",
              },
              {
                icon: Layers3,
                title: "Custom Software",
                desc: "Business solutions built to scale",
              },
              {
                icon: Zap,
                title: "Digital Innovation",
                desc: "Smart automation & integrations",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#14141f] p-4"
              >
                <div className="rounded-xl bg-violet-500/15 p-3 text-violet-400">
                  <item.icon size={26} />
                </div>

                <div>
                  <h2 className="font-semibold">
                    {item.title}
                  </h2>
                  <p className="text-sm text-gray-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}