"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  BriefcaseBusiness,
  ShieldCheck,
  Landmark,
} from "lucide-react";

const features = [
  {
    icon: BadgeCheck,
    title: "Professional Expertise",
  },
  {
    icon: ShieldCheck,
    title: "Complete Transparency",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Focused Solutions",
  },
  {
    icon: Landmark,
    title: "Trusted Financial Guidance",
  },
];

export default function CompanyStory() {
  return (
    <section className="relative overflow-hidden bg-white py-12 transition-colors duration-300 dark:bg-slate-950 sm:py-20 lg:py-28">
      {/* Background Blur (Sized down for smaller screens) */}
      <div className="absolute -left-20 top-20 h-56 w-56 rounded-full bg-blue-100 blur-3xl dark:bg-blue-900/30 sm:h-72 sm:w-72" />
      <div className="absolute -right-20 bottom-10 h-56 w-56 rounded-full bg-cyan-100 blur-3xl dark:bg-cyan-900/30 sm:h-72 sm:w-72" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT IMAGE SECTION */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative pb-6 sm:pb-10 lg:pb-0"
          >
            <div className="relative mx-auto max-w-[500px] lg:max-w-none">
              {/* Decorative Box (Scaled for mobile) */}
              <div className="absolute -left-3 -top-3 h-24 w-24 rounded-2xl bg-blue-100 dark:bg-blue-900/40 sm:-left-6 sm:-top-6 sm:h-40 sm:w-40 sm:rounded-3xl" />

              <Image
                src="/about/company-story.jpg"
                alt="About Our Firm"
                width={650}
                height={700}
                className="relative z-10 h-auto w-full rounded-2xl object-cover shadow-2xl sm:rounded-3xl"
              />

              {/* Floating Card (Position & Padding adjusted) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-4 right-2 z-20 rounded-xl border border-blue-100 bg-white p-3.5 shadow-xl dark:border-slate-700 dark:bg-black sm:-bottom-8 sm:right-6 sm:rounded-2xl sm:p-6"
              >
                <h3 className="text-2xl font-bold text-blue-600 sm:text-4xl">15+</h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 sm:mt-2 sm:text-base">
                  Years of Professional Experience
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col items-start"
          >
            {/* Badge */}
            <span className="rounded-full bg-blue-100 px-3.5 py-1.5 text-xs font-semibold text-blue-600 dark:bg-blue-900/40 dark:text-blue-300 sm:px-4 sm:py-2 sm:text-sm">
              About Our Firm
            </span>

            {/* Heading */}
            <h2 className="mt-4 text-2xl font-bold leading-tight text-black dark:text-white sm:mt-6 sm:text-4xl lg:text-5xl">
              Trusted Financial Experts{" "}
              <span className="block text-blue-600">
                Committed to Your Success
              </span>
            </h2>

            {/* Paragraphs */}
            <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
              We are a dedicated Chartered Accountant firm providing reliable
              financial, taxation, audit, GST, and compliance services for
              businesses, startups, professionals, and individuals.
            </p>

            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300 sm:mt-5 sm:text-base sm:leading-8">
              Our mission is to simplify complex financial matters and deliver
              practical solutions that help our clients stay compliant, minimize
              risks, and achieve sustainable business growth. We believe that
              trust, integrity, and long-term relationships are the foundation
              of every successful partnership.
            </p>

            {/* Features Grid */}
            <div className="mt-8 grid w-full gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-5">
              {features.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={index}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-3.5 transition-all duration-300 hover:border-blue-500 hover:shadow-lg dark:border-slate-700 dark:bg-black sm:gap-4 sm:rounded-2xl sm:p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300 sm:h-12 sm:w-12 sm:rounded-xl">
                      <Icon size={20} className="sm:h-[22px] sm:w-[22px]" />
                    </div>

                    <h4 className="text-sm font-semibold text-slate-800 dark:text-white sm:text-base">
                      {item.title}
                    </h4>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Stats (Fixed text wrapping & missing dark mode colors) */}
            <div className="mt-8 grid w-full grid-cols-3 gap-2 border-t border-slate-200 pt-6 dark:border-slate-700 sm:mt-10 sm:gap-6 sm:pt-8">
              <div>
                <h3 className="text-2xl font-bold text-blue-600 sm:text-3xl">
                  1500+
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:mt-2 sm:text-sm">
                  Tax Returns
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-blue-600 sm:text-3xl">
                  800+
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:mt-2 sm:text-sm">
                  Happy Clients
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-blue-600 sm:text-3xl">
                  15+
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:mt-2 sm:text-sm">
                  Years Experience
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}