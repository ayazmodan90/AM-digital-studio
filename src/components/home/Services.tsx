"use client";

import { motion } from "framer-motion";
import {
  Code2,
  ShoppingCart,
  LayoutDashboard,
  Bot,
  Smartphone,
  Palette,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    title: "Web Development",
    description: "Modern, responsive and high-performance websites.",
    icon: Code2,
  },
  {
    title: "E-commerce Development",
    description: "Custom online stores with powerful management systems.",
    icon: ShoppingCart,
  },
  {
    title: "ERP & CRM Software",
    description: "Smart business management solutions.",
    icon: LayoutDashboard,
  },
  {
    title: "AI Integration",
    description: "Intelligent chatbots and workflow automation.",
    icon: Bot,
  },
  {
    title: "Mobile App Development",
    description: "User-friendly Android and iOS applications.",
    icon: Smartphone,
  },
  {
    title: "UI/UX Design",
    description: "Creative interfaces with excellent user experience.",
    icon: Palette,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-[#08080d] px-5 py-20 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-400">
            Our Services
          </p>

          <h2 className="text-3xl font-bold md:text-5xl">
            Digital Solutions for{" "}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Your Business
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            From websites to custom software, we build
            digital solutions that help your business grow.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group rounded-2xl border border-white/10 bg-[#14141f] p-6 transition hover:border-violet-500/60 hover:shadow-lg hover:shadow-violet-500/10"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="rounded-xl bg-violet-500/15 p-4 text-violet-400">
                  <service.icon size={30} />
                </div>

                <ArrowUpRight className="text-gray-500 transition group-hover:text-violet-400" />
              </div>

              <h3 className="mb-3 text-xl font-bold">
                {service.title}
              </h3>

              <p className="leading-7 text-gray-400">
                {service.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}