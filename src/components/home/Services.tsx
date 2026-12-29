"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Code2,
  ShoppingCart,
  LayoutDashboard,
  Bot,
  Smartphone,
  Palette,
  ArrowUpRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const services = [
  {
    title: "Web Development",
    description:
      "Premium, responsive and high-performance websites designed to grow your business online.",
    icon: Code2,
    color: "from-violet-500 to-purple-600",
    glow: "shadow-violet-500/20",
  },
  {
    title: "E-commerce Development",
    description:
      "Modern online stores with product management, shopping carts and order management.",
    icon: ShoppingCart,
    color: "from-blue-500 to-cyan-500",
    glow: "shadow-blue-500/20",
  },
  {
    title: "ERP & CRM Software",
    description:
      "Custom business management systems, admin dashboards and powerful reporting tools.",
    icon: LayoutDashboard,
    color: "from-purple-500 to-pink-500",
    glow: "shadow-purple-500/20",
  },
  {
    title: "AI Integration",
    description:
      "Intelligent chatbots, AI-powered assistants and automated business workflows.",
    icon: Bot,
    color: "from-cyan-500 to-blue-600",
    glow: "shadow-cyan-500/20",
  },
  {
    title: "Mobile App Development",
    description:
      "Modern mobile applications with intuitive interfaces and seamless user experiences.",
    icon: Smartphone,
    color: "from-indigo-500 to-violet-600",
    glow: "shadow-indigo-500/20",
  },
  {
    title: "UI/UX Design",
    description:
      "Creative, premium and user-friendly digital interfaces that bring your brand to life.",
    icon: Palette,
    color: "from-pink-500 to-rose-600",
    glow: "shadow-pink-500/20",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#08080d] px-5 py-24 text-white md:py-32"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-violet-600/15 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 bottom-10 -z-10 h-80 w-80 rounded-full bg-blue-600/15 blur-[120px]" />

      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-violet-300">
            <Sparkles size={16} />

            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Our Services
            </span>
          </div>

          <h2 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
            Digital Solutions for{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Your Business
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            From premium websites to custom software, we
            build digital solutions that help your business
            grow and succeed online.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.1,
                }}
                whileHover={{ y: -8 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#191925] to-[#101018] p-7 transition-colors duration-300 hover:border-violet-500/50"
              >
                {/* Card Glow */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-violet-500/10 blur-3xl" />

                {/* Icon and Number */}
                <div className="relative mb-7 flex items-center justify-between">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${service.color} ${service.glow} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon size={30} strokeWidth={1.8} />
                  </div>

                  <span className="text-3xl font-bold text-white/10">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="mb-3 text-2xl font-bold">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mb-6 flex-1 leading-7 text-gray-400">
                  {service.description}
                </p>

                {/* Contact Button */}
                <Link
                  href="/#contact"
                  className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-violet-400 transition-colors hover:text-blue-400"
                >
                  Get a Quote

                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                {/* Bottom Gradient */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-500 group-hover:w-full" />
              </motion.article>
            );
          })}
        </div>

        {/* Project CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-16 overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-blue-500/10 p-8 text-center md:p-12"
        >
          <h3 className="text-2xl font-bold md:text-4xl">
            Have a Project in Mind?
          </h3>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-400">
            Let&apos;s transform your ideas into powerful
            digital solutions with AM Digital Studio.
          </p>

          <Link
            href="/#contact"
            className="mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-7 py-4 font-semibold text-white transition-transform hover:scale-105"
          >
            Start Your Project
            <ArrowRight size={19} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}