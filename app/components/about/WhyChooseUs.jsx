"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  ShieldCheck,
  Landmark,
  FileCheck2,
  Users,
  Clock3,
} from "lucide-react";

const features = [
  {
    icon: BadgeCheck,
    title: "Qualified CA Professionals",
    description:
      "Our experienced Chartered Accountants provide accurate financial guidance with complete professionalism and industry expertise.",
  },
  {
    icon: FileCheck2,
    title: "Tax & GST Expertise",
    description:
      "From Income Tax Returns to GST Registration and Compliance, we ensure timely and hassle-free financial management.",
  },
  {
    icon: ShieldCheck,
    title: "100% Confidentiality",
    description:
      "Your financial records and business information remain completely secure and confidential at every stage.",
  },
  {
    icon: Landmark,
    title: "Regulatory Compliance",
    description:
      "We help businesses stay compliant with Income Tax, GST, ROC, Audit, and other statutory regulations.",
  },
  {
    icon: Users,
    title: "Client-Centric Approach",
    description:
      "We understand every client's financial goals and provide personalized solutions that create long-term value.",
  },
  {
    icon: Clock3,
    title: "Timely & Reliable Service",
    description:
      "Deadlines matter. We deliver every service on time with accuracy, transparency, and complete dedication.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-slate-950 py-20 lg:py-28 transition-colors duration-300">
      {/* Background Blur */}
      <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-blue-100 dark:bg-blue-900/30 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan-100 dark:bg-cyan-900/30 blur-3xl" />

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
            Why Choose Our Firm
          </span>

          <h2 className="mt-5 text-4xl font-bold text-black dark:text-white lg:text-5xl">
            Trusted Financial Expertise
            <span className="block text-blue-600">
              Backed by Experience
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            We combine technical expertise, ethical practices, and personalized
            financial guidance to help businesses and individuals achieve
            compliance, stability, and long-term success.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                variants={item}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.25 },
                }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black p-8 shadow-md transition-all duration-300 hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-2xl"
              >
                {/* Hover Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-500 opacity-0 transition duration-500 group-hover:opacity-100" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-white dark:group-hover:bg-slate-800">
                    <Icon size={30} />
                  </div>

                  {/* Title */}
                  <h3 className="mb-4 text-2xl font-bold text-black dark:text-white transition-colors duration-500 group-hover:text-white">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="leading-8 text-slate-600 dark:text-slate-300 transition-colors duration-500 group-hover:text-blue-100">
                    {feature.description}
                  </p>
                </div>

                {/* Glow */}
                <div className="absolute -bottom-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-white/20 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Trust Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 rounded-3xl bg-gradient-to-r from-blue-600 to-blue-700 p-10 text-center shadow-xl dark:shadow-blue-900/40"
        >
          <h3 className="text-3xl font-bold text-white">
            Your Success is Our Commitment
          </h3>

          <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-blue-100">
            Whether you're an individual, startup, or established business, our
            experienced Chartered Accountants are committed to delivering
            accurate, transparent, and reliable financial solutions tailored to
            your needs.
          </p>
        </motion.div>
      </div>
    </section>
  );
}