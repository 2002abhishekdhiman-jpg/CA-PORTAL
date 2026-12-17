"use client";

import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import ConsultationModal from "../components/ConsultationModal";
import CountUp from "react-countup";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    x: -80,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export default function Hero() {

  const [openModal, setOpenModal] = useState(false);

  const stats = [
    { end: 5000, suffix: "+", label: "Clients" },
    { end: 10, suffix: "+", label: "Years" },
    { end: 99, suffix: "%", label: "Success" },
    { end: 24, suffix: "/7", label: "Support" },
  ];

  const dashboardStats = [
    {
      title: "GST Filed",
      value: 1240,
      suffix: "",
    },
    {
      title: "ITR",
      value: 890,
      suffix: "",
    },
  ];

  const chartData = dashboardStats.map((item) => ({
    name: item.title,
    Revenue: item.value,
  }));

  const floatingCards = [
    {
      title: "Revenue Growth",
      value: 28,
      suffix: "%",
      color: "text-blue-600",
      position:
        "absolute right-10 top-0 rounded-2xl border border-white/40 dark:border-slate-700 bg-white/70 dark:bg-black/80 p-5 shadow-xl backdrop-blur-xl",
    },
    {
      title: "Happy Clients",
      value: 5000,
      suffix: "+",
      color: "text-green-600",
      position:
        "absolute left-2 bottom-5 rounded-2xl border border-white/40 dark:border-slate-700 bg-white/70 dark:bg-black/80 p-5 shadow-xl backdrop-blur-xl",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-20 pb-12 transition-colors duration-500 dark:from-slate-950 dark:via-black dark:to-slate-950 sm:pt-28 lg:pt-32">
      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />

      {/* Background Blur Elements (Sized down for mobile) */}
      <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-blue-300/30 blur-[100px] sm:-left-40 sm:-top-40 sm:h-96 sm:w-96 sm:blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-60 w-60 rounded-full bg-cyan-300/20 blur-[100px] sm:h-80 sm:w-80 sm:blur-[120px]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid min-h-[calc(100vh-80px)] items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col items-start"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-medium text-blue-700 dark:border-slate-700 dark:bg-black dark:text-blue-400 sm:px-4 sm:py-2 sm:text-sm"
            >
              <ShieldCheck size={16} className="sm:h-[18px] sm:w-[18px]" />
              Trusted by 5000+ Businesses
            </motion.div>

            {/* Heading (Responsive Text Size) */}
            <motion.h1
              variants={itemVariants}
              className="mt-6 text-3xl font-extrabold leading-tight text-black dark:text-white sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Simplify Your{" "}
              <span className="inline-block text-blue-600">
                Tax & Compliance
              </span>{" "}
              Journey
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:mt-6 sm:text-lg sm:leading-8"
            >
              Professional Chartered Accountant services including GST,
              Income Tax, Company Registration, Accounting, Audit and
              Business Consultancy for startups and growing businesses.
            </motion.p>

            {/* Buttons (Full width on mobile) */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:gap-4"
            >
              <button
                onClick={() => setOpenModal(true)}
                className="group relative flex w-full items-center justify-center overflow-hidden rounded-xl border-2 border-blue-600 px-6 py-3.5 font-semibold text-blue-600 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-2xl active:scale-95 sm:w-auto sm:px-7 sm:py-4"
              >
                {/* Fill Animation */}
                <span className="absolute inset-0 -translate-x-full bg-blue-600 transition-transform duration-500 ease-out group-hover:translate-x-0"></span>

                {/* Shine Effect */}
                <span className="absolute inset-0 -translate-x-[120%] skew-x-12 bg-white/30 transition-transform duration-700 group-hover:translate-x-[120%]"></span>

                {/* Button Text */}
                <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                  Book Consultation
                </span>
              </button>

              <a
                href="/services"
                className="group flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-600 hover:shadow-xl active:scale-95 dark:border-slate-700 dark:bg-black dark:text-white dark:hover:border-blue-500 dark:hover:bg-slate-800 dark:hover:text-blue-400 sm:w-auto sm:px-7 sm:py-4"
              >
                Explore Services
                <ArrowRight
                  size={18}
                  className="transition-all duration-300 group-hover:translate-x-1 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                />
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap gap-4 sm:gap-6"
            >
              {[
                "ICAI Certified",
                "100% Secure",
                "Fast Processing",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm sm:text-base">
                  <CheckCircle2 size={16} className="text-green-500 sm:h-[18px] sm:w-[18px]" />
                  <span className="text-slate-700 dark:text-white">{item}</span>
                </div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="mt-10 grid w-full grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"
            >
              {stats.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.5,
                  }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-white/60 bg-white/80 p-3.5 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-black/80 sm:p-5"
                >
                  <h2 className="text-xl font-bold text-blue-600 sm:text-2xl">
                    <CountUp
                      start={0}
                      end={item.end}
                      duration={2.5}
                    />
                    {item.suffix}
                  </h2>

                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            className="relative flex w-full items-center justify-center pt-6 lg:pt-0"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Main Glass Card (Fixed width replaced with max-w-[420px] & w-full) */}
            <div className="relative h-auto w-full max-w-[420px] rounded-[30px] border border-white/40 bg-white/40 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:rounded-[40px] sm:p-8">

              {/* Dashboard */}
              <div className="rounded-2xl bg-white p-4 shadow-xl dark:bg-black sm:rounded-3xl sm:p-6">
                <h3 className="text-sm font-semibold text-slate-700 dark:text-white sm:text-base">
                  Business Overview
                </h3>

                <div className="mt-4 h-36 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 p-3 sm:mt-6 sm:h-40 sm:rounded-2xl sm:p-4">
                  <h3 className="mb-2 bg-transparent text-xs font-semibold text-white sm:text-sm">
                    Revenue Overview
                  </h3>

                  <ResponsiveContainer width="100%" height="80%">
                    <BarChart data={chartData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.2)"
                      />
                      <XAxis
                        dataKey="name"
                        tick={{ fill: "#fff", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: "#fff", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: "transparent" }}
                        contentStyle={{
                          padding: "4px 8px",
                          border: "none",
                          borderRadius: "8px",
                          backgroundColor: "#ffffff",
                          boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
                          fontSize: "12px"
                        }}
                      />
                      <Bar
                        dataKey="Revenue"
                        fill="#ffffff"
                        radius={[6, 6, 0, 0]}
                        barSize={6}
                        activeBar={{ fill: "#ffffff" }}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
                  {dashboardStats.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-lg bg-slate-100 p-3 dark:bg-slate-900 sm:rounded-xl sm:p-4"
                    >
                      <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                        {item.title}
                      </p>

                      <h4 className="mt-1 text-lg font-bold dark:text-white sm:mt-2 sm:text-2xl">
                        <CountUp
                          start={0}
                          end={item.value}
                          duration={2}
                        />
                        {item.suffix}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Cards (Responsive position and scaling) */}
              {floatingCards.map((card) => (
                <motion.div
                  key={card.title}
                  className={`${card.position} scale-90 sm:scale-100`}
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <p className="text-xs text-slate-500 sm:text-sm">
                    {card.title}
                  </p>

                  <h2 className={`mt-1 text-xl font-bold sm:mt-2 sm:text-3xl ${card.color}`}>
                    {card.title === "Revenue Growth" && "+"}

                    <CountUp
                      start={0}
                      end={card.value}
                      duration={2.5}
                    />

                    {card.suffix}
                  </h2>
                </motion.div>
              ))}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}