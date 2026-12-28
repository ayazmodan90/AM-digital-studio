"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  MessageSquare,
  CheckCircle,
  User,
} from "lucide-react";

const services = [
  "Web Development",
  "E-commerce Development",
  "ERP & CRM Software",
  "AI Integration",
  "Mobile App Development",
  "UI/UX Design",
  "Other",
];

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Unable to send inquiry.");
      }

      setSuccess(true);
      form.reset();
    } catch {
      setError("Inquiry send nahi hui. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#101018] px-4 py-3 text-white outline-none transition focus:border-violet-500";

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-[#08080d] px-5 py-24 text-white"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-400">
            Contact Us
          </p>

          <h2 className="text-4xl font-bold md:text-6xl">
            Let&apos;s Build{" "}
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              Something Great
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Have a project idea? Send your requirements to
            AM Digital Studio.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-[#14141f] p-6 md:p-10"
        >
          <div className="mb-8 flex items-center gap-4">
            <div className="rounded-2xl bg-violet-500/15 p-4 text-violet-400">
              <MessageSquare size={28} />
            </div>

            <div>
              <h3 className="text-2xl font-bold">
                Project Inquiry
              </h3>
              <p className="text-sm text-gray-400">
                Fill in your project details.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm text-gray-300">
                  <User size={16} className="mr-2 inline" />
                  Full Name
                </span>
                <input
                  name="name"
                  placeholder="Enter your name"
                  required
                  className={inputClass}
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm text-gray-300">
                  <Mail size={16} className="mr-2 inline" />
                  Email Address
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  className={inputClass}
                />
              </label>
            </div>

            <label className="block space-y-2">
              <span className="text-sm text-gray-300">
                Phone Number
              </span>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                required
                className={inputClass}
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm text-gray-300">
                Select Service
              </span>
              <select
                name="service"
                required
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled>
                  Choose a service
                </option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-2">
              <span className="text-sm text-gray-300">
                Project Details
              </span>
              <textarea
                name="message"
                rows={5}
                placeholder="Describe your project requirements..."
                required
                className={inputClass}
              />
            </label>

            {success && (
              <p role="status" className="flex items-center gap-2 text-green-400">
                <CheckCircle size={18} />
                Inquiry submitted successfully!
              </p>
            )}

            {error && (
              <p role="alert" className="text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-4 font-semibold transition hover:opacity-90 disabled:opacity-50"
            >
              <Send size={18} />
              {loading ? "Sending..." : "Send Inquiry"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}