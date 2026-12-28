"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Lock } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#08080d]/95 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">

        {/* Company Logo */}
        <Link
          href="/#home"
          className="flex items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-xl">
            <Image
              src="/images/am-logo.png"
              alt="AM Digital Studio Logo"
              fill
              priority
              className="object-contain"
            />
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-white">
              AM Digital
              <span className="text-violet-400"> Studio</span>
            </span>
            <span className="text-[10px] tracking-[0.2em] text-gray-400">
              DIGITAL SOLUTIONS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={`/${link.href}`}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-violet-400"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Admin Button */}
        <Link
          href="/admin/login"
          className="hidden items-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 px-5 py-2.5 text-sm font-semibold text-violet-300 transition hover:bg-violet-500 hover:text-white lg:flex"
        >
          <Lock size={16} />
          Admin Login
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="rounded-lg border border-white/10 p-2 text-white lg:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#08080d] px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={`/${link.href}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-violet-400"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/admin/login"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 font-semibold text-white"
            >
              <Lock size={16} />
              Admin Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}