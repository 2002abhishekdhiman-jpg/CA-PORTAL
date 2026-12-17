"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaFileInvoiceDollar,
  FaCheckCircle,
  FaArrowRight,
  FaUserTie,
} from "react-icons/fa";
import ConsultationModal from "../ConsultationModal";
import { useRouter } from "next/navigation";
import { Link } from "lucide-react";

export default function Hero() {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();
  return (
    
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16 transition-colors duration-300 dark:from-slate-950 dark:via-black dark:to-black sm:py-24 lg:py-32">
      {/* Consultation Modal */}
      {ConsultationModal && (
        <ConsultationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      {/* Background Blur Effects (Responsive Sizes) */}
      <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-blue-300/30 blur-[100px] dark:bg-blue-600/20 sm:-left-32 sm:h-96 sm:w-96 sm:blur-[140px]" />
      <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-cyan-300/30 blur-[100px] dark:bg-cyan-500/20 sm:-right-32 sm:h-96 sm:w-96 sm:blur-[140px]" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,.05)_1px,transparent_1px)] bg-[size:30px_30px] dark:bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] sm:bg-[size:45px_45px]" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            {/* Tag Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-100 px-4 py-1.5 text-xs font-semibold text-blue-700 backdrop-blur-xl transition-colors duration-300 dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-300 sm:px-5 sm:py-2 sm:text-sm">
              <FaFileInvoiceDollar />
              Transparent Pricing
            </span>

            {/* Main Heading */}
            <h1 className="mt-5 text-3xl font-extrabold leading-tight text-black transition-colors duration-300 dark:text-white sm:mt-7 sm:text-5xl lg:text-6xl">
              Affordable Plans{" "}
              <span className="block bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400">
                For Every Business
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 transition-colors duration-300 dark:text-slate-300 sm:mt-7 sm:text-lg sm:leading-8">
              Choose the right accounting, taxation, GST and compliance package
              for your business. Transparent pricing with no hidden charges.
            </p>

            {/* Key Features Grid */}
            <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
              {[
                "No Hidden Charges",
                "Dedicated CA Support",
                "100% Compliance",
                "Fast Turnaround",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 sm:gap-3">
                  <FaCheckCircle className="shrink-0 text-blue-600 dark:text-blue-400" />
                  <span className="text-sm font-medium text-slate-700 transition-colors duration-300 dark:text-slate-300 sm:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3.5 sm:mt-10 sm:flex-row sm:gap-5">
              <button
                onClick={() => router.push("/pricing")}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-2xl sm:w-auto sm:px-8 sm:py-4"
              >
                Get Started
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full rounded-xl border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-800 transition-all duration-300 hover:border-blue-500 hover:bg-blue-50 dark:border-white/20 dark:bg-transparent dark:text-white dark:hover:border-blue-500 dark:hover:bg-white/10 sm:w-auto sm:px-8 sm:py-4"
              >
                Book Consultation
              </button>
            </div>
          </motion.div>

          {/* Right Card Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center px- sm:px-4"
          >
            {/* Main Pricing Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: "easeInOut",
              }}
              className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-2xl backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-white/10 sm:rounded-3xl sm:p-8"
            >
              <div className="mb-5 flex items-center gap-3 sm:mb-6">
                <div className="rounded-xl bg-blue-600 p-3 text-white sm:p-4">
                  <FaUserTie className="text-xl sm:text-2xl" />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-black transition-colors duration-300 dark:text-white sm:text-2xl">
                    Professional Plan
                  </h3>
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-300 sm:text-sm">
                    Most Popular
                  </p>
                </div>
              </div>

              {/* Price Tag */}
              <h2 className="text-3xl font-extrabold text-black transition-colors duration-300 dark:text-white sm:text-5xl">
                ₹4,999
                <span className="text-sm font-medium text-slate-500 dark:text-slate-300 sm:text-lg">
                  /month
                </span>
              </h2>

              {/* Plan Included Items */}
              <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
                {[
                  "GST Registration",
                  "Monthly GST Returns",
                  "Income Tax Filing",
                  "Accounting Support",
                  "Email & Phone Support",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 sm:gap-3">
                    <FaCheckCircle className="shrink-0 text-cyan-500 dark:text-cyan-400" />
                    <span className="text-sm text-slate-700 transition-colors duration-300 dark:text-slate-200 sm:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => router.push("/pricing")}
                className="mt-6 w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-blue-700 sm:mt-8 sm:py-4"
              >
                Choose Plan
              </button>
            </motion.div>

            {/* Left Floating Badge (Adjusted for mobile to avoid side overflow) */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut",
              }}
              className="absolute -left-2 top-4 rounded-xl border border-slate-200 bg-white/95 p-3.5 shadow-xl backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-slate-900/90 sm:-left-8 sm:top-12 sm:rounded-2xl sm:p-5"
            >
              <h3 className="text-xl font-bold text-black transition-colors duration-300 dark:text-white sm:text-3xl">
                1500+
              </h3>
              <p className="text-[11px] font-medium text-slate-600 transition-colors duration-300 dark:text-slate-300 sm:text-sm">
                Businesses Trust Us
              </p>
            </motion.div>

            {/* Right Floating Badge (Adjusted for mobile to avoid side overflow) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3.5,
                ease: "easeInOut",
              }}
              className="absolute -right-2 bottom-4 rounded-xl border border-slate-200 bg-white/95 p-3.5 shadow-xl backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-slate-900/90 sm:-right-8 sm:bottom-12 sm:rounded-2xl sm:p-5"
            >
              <h3 className="text-xl font-bold text-black transition-colors duration-300 dark:text-white sm:text-3xl">
                99%
              </h3>
              <p className="text-[11px] font-medium text-slate-600 transition-colors duration-300 dark:text-slate-300 sm:text-sm">
                Client Satisfaction
              </p>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}