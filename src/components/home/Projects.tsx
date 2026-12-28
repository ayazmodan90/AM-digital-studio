"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Globe,
  ShoppingCart,
  LayoutDashboard,
  ArrowUpRight,
  FolderCode,
} from "lucide-react";

const projects = [
  {
    title: "Business Website",
    category: "Web Development",
    description:
      "A modern, responsive business website with a premium user experience.",
    icon: Globe,
    technologies: ["Next.js", "React", "Tailwind CSS"],
    color: "from-violet-600 to-purple-500",
  },
  {
    title: "E-commerce Store",
    category: "E-commerce",
    description:
      "An online shopping platform with product management and order tracking.",
    icon: ShoppingCart,
    technologies: ["Next.js", "Firebase", "TypeScript"],
    color: "from-blue-600 to-cyan-500",
  },
  {
    title: "Public Issue Management",
    category: "Full Stack Development",
    description:
      "A public issue reporting platform with an admin dashboard and status tracking.",
    icon: LayoutDashboard,
    technologies: ["Next.js", "Prisma", "MySQL"],
    color: "from-purple-600 to-pink-500",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 bg-[#08080d] px-5 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2">
            <FolderCode size={16} className="text-violet-400" />
            <span className="text-xs font-semibold uppercase tracking-widest text-violet-300">
              Our Projects
            </span>
          </div>

          <h2 className="text-4xl font-bold md:text-6xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Explore our portfolio of digital solutions,
            websites and custom software.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#14141f] transition hover:border-violet-500/50"
              >
                {/* Project Preview */}
                <div
                  className={`relative flex h-52 items-center justify-center bg-gradient-to-br ${project.color}`}
                >
                  <Icon
                    size={76}
                    strokeWidth={1.3}
                    className="text-white transition-transform duration-300 group-hover:scale-110"
                  />

                  <span className="absolute right-4 top-4 rounded-full bg-black/20 px-3 py-1 text-xs">
                    0{index + 1}
                  </span>
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <p className="mb-2 text-sm font-medium text-violet-400">
                    {project.category}
                  </p>

                  <h3 className="mb-3 text-2xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mb-5 leading-7 text-gray-400">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 font-semibold text-violet-400 hover:text-blue-400"
                  >
                    Discuss a Similar Project
                    <ArrowUpRight size={18} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}