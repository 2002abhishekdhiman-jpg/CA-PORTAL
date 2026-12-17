"use client";

import { motion } from "framer-motion";
import {
  FaComments,
  FaClipboardList,
  FaFileUpload,
  FaCheckCircle,
} from "react-icons/fa";

const process = [
  {
    id: "01",
    icon: FaComments,
    title: "Book a Consultation",
    description:
      "Schedule a free consultation with our Chartered Accountants to discuss your business requirements and financial goals.",
  },
  {
    id: "02",
    icon: FaClipboardList,
    title: "Choose the Right Plan",
    description:
      "Select the pricing package that best fits your taxation, accounting, GST, or compliance needs.",
  },
  {
    id: "03",
    icon: FaFileUpload,
    title: "Submit Documents",
    description:
      "Securely upload your financial documents. Our experts will review everything and begin the process immediately.",
  },
  {
    id: "04",
    icon: FaCheckCircle,
    title: "Relax, We Handle Everything",
    description:
      "Our CA professionals complete your work accurately and on time while keeping you informed throughout the process.",
  },
];

export default function Process() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24 transition-colors duration-300 dark:bg-slate-950">
      {/* Background */}
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-100 blur-[150px] dark:bg-blue-900/20" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-100 blur-[150px] dark:bg-cyan-900/20" />

      <div className="container relative z-10 mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-600 transition-colors duration-300 dark:bg-blue-900/30 dark:text-blue-400">
            How It Works
          </span>

          <h2 className="mt-6 text-4xl font-bold text-black transition-colors duration-300 dark:text-white lg:text-5xl">
            A Simple &
            <span className="block text-blue-600 dark:text-blue-400">
              Hassle-Free Process
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600 transition-colors duration-300 dark:text-slate-300">
            We've simplified accounting and compliance so you can focus on
            growing your business while we take care of everything else.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 hidden h-full w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-600 to-cyan-400 lg:block" />

          {process.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.id}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -80 : 80,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                className={`relative mb-16 flex ${index % 2 === 0
                    ? "lg:justify-start"
                    : "lg:justify-end"
                  }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-1/2 top-10 hidden -translate-x-1/2 lg:flex">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl">
                    <Icon size={24} />
                  </div>
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{
                    y: -10,
                    scale: 1.02,
                  }}
                  className="group w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:border-blue-500 hover:shadow-2xl dark:border-slate-700 dark:bg-black dark:hover:border-blue-400 lg:w-[45%]"
                >
                  {/* Mobile Icon */}
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white lg:hidden">
                    <Icon size={24} />
                  </div>

                  {/* Step Number */}
                  <span className="text-sm font-bold tracking-widest text-blue-600 dark:text-blue-400">
                    STEP {step.id}
                  </span>

                  {/* Title */}
                  <h3 className="mt-3 text-2xl font-bold text-black transition-colors duration-300 dark:text-white">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 leading-8 text-slate-600 transition-colors duration-300 dark:text-slate-300">
                    {step.description}
                  </p>

                  {/* Hover Line */}
                  <div className="mt-6 h-1 w-0 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-700 ease-out group-hover:w-full" />
                </motion.div>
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
          className="mt-10 rounded-3xl bg-gradient-to-r from-blue-600 to-blue-700 p-10 text-center shadow-xl dark:shadow-blue-900/30"
        >
          <h3 className="text-3xl font-bold text-white">
            Ready to Get Started?
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-blue-100">
            Let our experienced Chartered Accountants handle your taxation,
            accounting, GST, audit, and compliance while you focus on growing
            your business.
          </p>

          <button className="mt-8 rounded-xl bg-white px-8 py-4 font-semibold text-blue-600 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 dark:bg-black dark:text-blue-400 dark:hover:bg-slate-800">
            Schedule a Free Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
}