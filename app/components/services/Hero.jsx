// services/Hero.jsx
'use client'

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from 'lucide-react';
import Link from "next/link";
import { useState } from "react";

const Hero = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  return (

    <section className="relative overflow-hidden py-28">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-950 dark:via-black dark:to-blue-950 transition-colors duration-300" />

      {/* Animated Blobs */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute -top-32 -left-20 h-80 w-80 rounded-full bg-blue-300/30 dark:bg-blue-700/20 blur-3xl"
      />

      <motion.div
        animate={{
          y: [0, 40, 0],
          x: [0, -25, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-300/30 dark:bg-cyan-700/20 blur-3xl"
      />

      {/* Small Floating Circle */}
      <motion.div
        animate={{
          y: [0, -25, 0],
          rotate: [0, 360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-20 right-32 h-24 w-24 rounded-full border border-blue-200 dark:border-slate-700 bg-white/40 dark:bg-black/40 backdrop-blur-xl"
      />

      <div className="relative mx-auto max-w-7xl px-6">

        <motion.div
          initial={{
            opacity: 0,
            y: 70,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: .8,
          }}
          className="mx-auto max-w-4xl text-center"
        >

          {/* Badge */}
          <span className="rounded-full border border-blue-200 dark:border-blue-700 bg-blue-100 dark:bg-blue-900/40 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-blue-700 dark:text-blue-300">
            Our Professional Services
          </span>

          {/* Heading */}
          <h1 className="mt-8 text-5xl font-extrabold leading-tight text-black dark:text-white md:text-7xl">

            Complete
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              {" "}
              Tax & Compliance
            </span>

            <br />

            Solutions For Your Business
          </h1>

          {/* Description */}
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300 md:text-xl">

            We help startups, MSMEs and enterprises with GST,
            Income Tax, Company Registration, Accounting,
            Payroll and ROC Compliance so you can focus on
            growing your business.

          </p>

          {/* Buttons */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            {user ? (
              <Link
                href="/dashboard"
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-blue-700 dark:shadow-blue-900/40"
              >
                Dashboard
                <ArrowRight size={20} />
              </Link>
            ) : (
              <Link
                href="/auth/signup"
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-blue-700 dark:shadow-blue-900/40"
              >
                Get Started
                <ArrowRight size={20} />
              </Link>
            )}
          </div>
          {/* Features */}
          <div className="mt-16 flex flex-wrap justify-center gap-8">

            {[
              "Experienced CA Team",
              "500+ Happy Clients",
              "100% Compliance",
            ].map((item, index) => (

              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * .2,
                }}
                className="flex items-center gap-2 text-slate-700 dark:text-slate-300"
              >

                <CheckCircle className="text-green-500" />

                <span className="font-medium">
                  {item}
                </span>

              </motion.div>

            ))}

          </div>

        </motion.div>

      </div>

    </section>
  )
}


export default Hero