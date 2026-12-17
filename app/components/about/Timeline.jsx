"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Users,
  Receipt,
  BriefcaseBusiness,
  Trophy,
} from "lucide-react";

const timeline = [
  {
    year: "2012",
    title: "Firm Established",
    description:
      "Our Chartered Accountant firm was founded with the vision of providing transparent, reliable, and professional financial services.",
    icon: Building2,
  },
  {
    year: "2015",
    title: "500+ Happy Clients",
    description:
      "Successfully helped individuals, startups, and businesses with taxation, accounting, and financial compliance.",
    icon: Users,
  },
  {
    year: "2018",
    title: "GST Services Started",
    description:
      "Expanded our expertise by offering complete GST registration, return filing, and compliance solutions.",
    icon: Receipt,
  },
  {
    year: "2022",
    title: "Corporate Advisory",
    description:
      "Started providing strategic business advisory, company registration, ROC compliance, and financial planning.",
    icon: BriefcaseBusiness,
  },
  {
    year: "2026",
    title: "1500+ Clients Served",
    description:
      "Today, we proudly serve hundreds of businesses and individuals with trusted accounting and tax solutions.",
    icon: Trophy,
  },
];

export default function Timeline() {
  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 py-20 lg:py-28 transition-colors duration-300">
      {/* Background Blur */}
      <div className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-blue-100 dark:bg-blue-900/30 blur-3xl" />
      <div className="absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-cyan-100 dark:bg-cyan-900/30 blur-3xl" />

      <div className="container relative z-10 mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full bg-blue-100 dark:bg-blue-900/40 px-4 py-2 text-sm font-semibold text-blue-600 dark:text-blue-300">
            Our Journey
          </span>

          <h2 className="mt-5 text-4xl font-bold text-black dark:text-white lg:text-5xl">
            Milestones That Built
            <span className="block text-blue-600">
              Client Trust
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Our journey reflects years of dedication, professionalism, and a
            commitment to helping businesses and individuals achieve financial
            success.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 hidden h-full w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-600 to-cyan-400 lg:block" />

          {timeline.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -100 : 100,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                className={`relative mb-16 flex ${index % 2 === 0
                    ? "lg:justify-start"
                    : "lg:justify-end"
                  }`}
              >
                {/* Card */}
                <div className="group relative w-full rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-2xl lg:w-[45%]">
                  {/* Top Border */}
                  <div
                    className="absolute left-0 top-0 h-1 w-0 origin-left bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-700 ease-out group-hover:w-full"
                  />

                  {/* Icon */}
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Icon size={30} />
                  </div>

                  {/* Year */}
                  <span className="text-sm font-semibold text-blue-600 dark:text-blue-300">
                    {item.year}
                  </span>

                  {/* Title */}
                  <h3 className="mt-2 text-2xl font-bold text-black dark:text-white">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 leading-8 text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                {/* Timeline Dot */}
                <motion.div
                  whileHover={{ scale: 1.3 }}
                  className="absolute left-1/2 top-10 hidden h-6 w-6 -translate-x-1/2 rounded-full border-4 border-white dark:border-slate-950 bg-blue-600 shadow-lg lg:block"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl bg-gradient-to-r from-blue-600 to-blue-700 p-10 text-center shadow-xl dark:shadow-blue-900/40"
        >
          <h3 className="text-3xl font-bold text-white">
            Every Milestone Reflects Our Commitment
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-blue-100">
            From our first client to serving thousands of businesses today, our
            journey has always been guided by integrity, accuracy, and a
            commitment to delivering reliable Chartered Accountant services.
          </p>
        </motion.div>
      </div>
    </section>
  );
}