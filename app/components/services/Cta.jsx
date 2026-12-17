"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ConsultationModal from "../ConsultationModal";

const Cta = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-600 py-24 dark:from-slate-950 dark:via-blue-950 dark:to-black transition-colors duration-300">
      <ConsultationModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />

      {/* Floating Shapes */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute left-10 top-10 h-40 w-40 rounded-full bg-white/10 dark:bg-blue-500/10 blur-xl"
      />

      <motion.div
        animate={{
          y: [0, 40, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute bottom-10 right-10 h-52 w-52 rounded-full bg-white/10 dark:bg-cyan-500/10 blur-xl"
      />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <p className="text-sm font-bold uppercase tracking-[5px] text-blue-100 dark:text-blue-300">
            Get Started Today
          </p>

          <h2 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Need Professional
            <br />
            <span className="text-cyan-200 dark:text-cyan-300">
              Tax & Business Support?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100 dark:text-slate-300">
            Let our experts handle your compliance, accounting and taxation
            needs while you focus on growing your business.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <motion.button
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={() => setOpenModal(true)}
              className="flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-bold text-blue-700 shadow-2xl transition-all duration-300 hover:bg-slate-100 dark:bg-black dark:text-blue-400 dark:hover:bg-slate-800"
            >
              Book Free Consultation
              <ArrowRight size={20} />
            </motion.button>

            <motion.a
              href="tel:+919520936655"
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="cursor-pointer rounded-xl border-2 border-white px-8 py-4 font-bold text-white transition-all duration-300 hover:bg-white hover:text-blue-700 dark:border-slate-300 dark:hover:bg-slate-100 dark:hover:text-black"
            >
              Contact Us
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Cta;