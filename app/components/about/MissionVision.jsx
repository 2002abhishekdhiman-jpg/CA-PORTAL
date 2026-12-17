"use client";

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  ShieldCheck,
} from "lucide-react";

const cards = [
  {
    title: "Our Mission",
    icon: Target,
    description:
      "To provide accurate, transparent, and reliable accounting, taxation, GST, audit, and compliance services that help businesses and individuals achieve long-term financial success.",
  },
  {
    title: "Our Vision",
    icon: Eye,
    description:
      "To become one of the most trusted Chartered Accountant firms by delivering innovative financial solutions, maintaining the highest ethical standards, and building long-lasting client relationships.",
  },
  {
    title: "Our Core Values",
    icon: ShieldCheck,
    description:
      "Integrity, confidentiality, professionalism, client-first approach, continuous learning, and excellence are the values that guide every service we provide.",
  },
];

export default function MissionVision() {
  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 py-20 lg:py-28 transition-colors duration-300">
      {/* Background Blur */}
      <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-blue-100 dark:bg-blue-900/30 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-cyan-100 dark:bg-cyan-900/30 blur-3xl" />

      <div className="container relative z-10 mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-blue-100 dark:bg-blue-900/40 px-4 py-2 text-sm font-semibold text-blue-600 dark:text-blue-300">
            Our Foundation
          </span>

          <h2 className="mt-5 text-4xl font-bold text-black dark:text-white lg:text-5xl">
            Mission, Vision & Values
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Every financial decision we make is driven by integrity,
            professionalism, and a commitment to helping our clients grow with
            confidence.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black p-8 shadow-lg transition-all duration-300 hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-2xl"
              >
                {/* Top Border Animation */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-500 group-hover:w-full" />

                {/* Icon */}
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <Icon size={30} />
                </div>

                {/* Title */}
                <h3 className="mb-4 text-2xl font-bold text-black dark:text-white">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="leading-8 text-slate-600 dark:text-slate-300">
                  {card.description}
                </p>

                {/* Hover Glow */}
                <div className="absolute -bottom-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl bg-gradient-to-r from-blue-600 to-blue-700 p-10 text-center shadow-xl dark:shadow-blue-900/30"
        >
          <h3 className="text-3xl font-bold text-white">
            "Your Financial Success is Our Responsibility."
          </h3>

          <p className="mx-auto mt-4 max-w-3xl text-blue-100 leading-8">
            We are committed to delivering trustworthy financial guidance,
            ensuring compliance, and helping our clients achieve sustainable
            business growth through expert Chartered Accountant services.
          </p>
        </motion.div>
      </div>
    </section>
  );
}