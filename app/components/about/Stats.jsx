"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import {
  FileText,
  Users,
  Building2,
  Award,
} from "lucide-react";

const stats = [
  {
    icon: FileText,
    number: 1500,
    suffix: "+",
    title: "Tax Returns Filed",
    description: "Income Tax & GST Returns Successfully Filed",
  },
  {
    icon: Users,
    number: 800,
    suffix: "+",
    title: "Happy Clients",
    description: "Individuals, Startups & Businesses Served",
  },
  {
    icon: Building2,
    number: 200,
    suffix: "+",
    title: "Business Registrations",
    description: "Companies, LLPs & MSMEs Registered",
  },
  {
    icon: Award,
    number: 15,
    suffix: "+",
    title: "Years of Excellence",
    description: "Professional Accounting & Advisory Experience",
  },
];

export default function Stats() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-blue-950 dark:to-black py-20 lg:py-28 transition-colors duration-300"
    >
      {/* Background Blur */}
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[140px]" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-500/20 blur-[140px]" />

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.05)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:45px_45px]" />

      <div className="container relative z-10 mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full border border-blue-200 dark:border-blue-400/30 bg-blue-100 dark:bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-700 dark:text-blue-300">
            Our Achievements
          </span>

          <h2 className="mt-5 text-4xl font-bold text-black dark:text-white lg:text-5xl">
            Numbers That Reflect
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Our Commitment
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Our success is measured by the trust of our clients, timely
            compliance, and years of professional excellence.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: .6,
                  delay: index * .15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/10 p-8 backdrop-blur-xl transition duration-300 hover:border-blue-400 dark:hover:border-blue-400/40 hover:shadow-2xl"
              >
                {/* Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-500/20 opacity-0 transition duration-500 group-hover:opacity-100" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Icon size={30} />
                  </div>

                  {/* Number */}
                  <h3 className="text-center text-5xl font-extrabold text-black dark:text-white">
                    {inView && (
                      <CountUp
                        end={item.number}
                        duration={2.5}
                        suffix={item.suffix}
                      />
                    )}
                  </h3>

                  {/* Title */}
                  <h4 className="mt-4 text-center text-xl font-semibold text-black dark:text-white">
                    {item.title}
                  </h4>

                  {/* Description */}
                  <p className="mt-3 text-center text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Line */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/10 p-10 text-center backdrop-blur-xl"
        >
          <h3 className="text-3xl font-bold text-black dark:text-white">
            Trusted by Businesses Across Multiple Industries
          </h3>

          <p className="mx-auto mt-5 max-w-4xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            From income tax filing and GST compliance to audit, accounting, and
            business advisory, we help individuals, startups, and enterprises
            manage their finances with confidence and complete compliance.
          </p>
        </motion.div>
      </div>
    </section>
  );
}