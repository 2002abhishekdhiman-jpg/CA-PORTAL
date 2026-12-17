"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { useState } from "react";
import ConsultationModal from "../ConsultationModal";

export default function Hero() {

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16 transition-colors duration-300 dark:from-slate-950 dark:via-black dark:to-black sm:py-24 lg:py-28">
      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Background Blur (Sized down for mobile to prevent performance lag) */}
      <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-blue-600/20 blur-[100px] sm:-left-32 sm:h-96 sm:w-96 sm:blur-[130px]" />
      <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-cyan-500/20 blur-[100px] sm:-right-32 sm:h-96 sm:w-96 sm:blur-[130px]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.05)_1px,transparent_1px)] bg-[size:30px_30px] dark:bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] sm:bg-[size:45px_45px]" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-100 px-3.5 py-1.5 text-xs font-medium text-blue-700 backdrop-blur-md dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-300 sm:px-4 sm:py-2 sm:text-sm">
              <ShieldCheck size={16} />
              Trusted Chartered Accountant Firm
            </div>

            {/* Heading (Responsive Typography) */}
            <h1 className="mt-5 text-3xl font-extrabold leading-tight text-black dark:text-white sm:mt-7 sm:text-5xl lg:text-6xl">
              Expert Financial{" "}
              <span className="block bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-400">
                Solutions for
              </span>{" "}
              Your Business
            </h1>

            {/* Description */}
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300 sm:mt-7 sm:max-w-xl sm:text-lg sm:leading-8">
              We provide professional Chartered Accountant services including
              Income Tax, GST, Audit, Accounting, ROC Compliance, Company
              Registration and Financial Advisory to help your business grow
              confidently.
            </p>

            {/* Buttons (Full Width on Mobile) */}
            <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
              <button
                onClick={() => setIsModalOpen(true)}
                className="group flex w-full items-center justify-center rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-2xl active:scale-95 sm:w-auto sm:px-8 sm:py-4"
              >
                <span className="flex items-center gap-2">
                  Book Consultation
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </span>
              </button>
            </div>

            {/* Highlights (Fixed contrast issue for light mode) */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-8">
              <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 sm:text-base">
                <CheckCircle2 className="text-blue-500 dark:text-blue-400" size={18} />
                Income Tax Experts
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 sm:text-base">
                <CheckCircle2 className="text-blue-500 dark:text-blue-400" size={18} />
                GST & Audit Services
              </div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="relative mt-4 flex justify-center lg:mt-0"
          >
            {/* Image Wrapper (Maintains aspect ratio & bounds) */}
            <div className="relative w-full max-w-[340px] sm:max-w-[450px] lg:max-w-[500px]">

              {/* Floating Card 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute -left-2 top-4 z-20 rounded-xl border border-slate-200 bg-white/90 p-3 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90 sm:-left-8 sm:top-8 sm:rounded-2xl sm:p-4"
              >
                <h3 className="text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-3xl">
                  1500+
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                  Tax Returns Filed
                </p>
              </motion.div>

              {/* Floating Card 2 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute -right-2 bottom-4 z-20 rounded-xl border border-slate-200 bg-white/90 p-3 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90 sm:-right-6 sm:bottom-8 sm:rounded-2xl sm:p-4"
              >
                <h3 className="text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-3xl">
                  800+
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                  Happy Clients
                </p>
              </motion.div>

              {/* Floating Card 3 */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut",
                }}
                className="absolute -right-2 top-2 z-20 rounded-xl border border-slate-200 bg-white/90 p-3 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90 sm:right-2 sm:top-6 sm:rounded-2xl sm:p-4"
              >
                <h3 className="text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-3xl">
                  15+
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                  Years Experience
                </p>
              </motion.div>

              {/* Main Image */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut",
                }}
                className="overflow-hidden rounded-2xl shadow-2xl sm:rounded-3xl"
              >
                <Image
                  src="https://plus.unsplash.com/premium_vector-1710425434883-777491e24a16?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Chartered Accountant"
                  width={500}
                  height={500}
                  priority
                  className="h-auto w-full object-cover"
                />
              </motion.div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}