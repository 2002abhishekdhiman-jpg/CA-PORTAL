"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaCheck, FaTimes } from "react-icons/fa";

const comparisonData = [
  {
    feature: "Income Tax Return Filing",
    starter: true,
    professional: true,
    enterprise: true,
  },
  {
    feature: "GST Registration",
    starter: false,
    professional: true,
    enterprise: true,
  },
  {
    feature: "Monthly GST Returns",
    starter: false,
    professional: true,
    enterprise: true,
  },
  {
    feature: "Accounting & Bookkeeping",
    starter: false,
    professional: true,
    enterprise: true,
  },
  {
    feature: "ROC Compliance",
    starter: false,
    professional: true,
    enterprise: true,
  },
  {
    feature: "Audit & Assurance",
    starter: false,
    professional: false,
    enterprise: true,
  },
  {
    feature: "Payroll Management",
    starter: false,
    professional: false,
    enterprise: true,
  },
  {
    feature: "Dedicated CA Support",
    starter: false,
    professional: false,
    enterprise: true,
  },
  {
    feature: "Priority Support",
    starter: false,
    professional: true,
    enterprise: true,
  },
  {
    feature: "Unlimited Consultation",
    starter: false,
    professional: false,
    enterprise: true,
  },
];

export default function ServiceComparison() {
  return (
    <section className="relative overflow-hidden bg-white py-12 transition-colors duration-300 dark:bg-slate-950 sm:py-20 lg:py-24">
      {/* Background Blur Effects */}
      <div className="absolute -left-32 top-20 h-64 w-64 rounded-full bg-blue-100 blur-3xl dark:bg-blue-900/20 sm:h-80 sm:w-80" />
      <div className="absolute -right-32 bottom-20 h-64 w-64 rounded-full bg-cyan-100 blur-3xl dark:bg-cyan-900/20 sm:h-80 sm:w-80" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        {/* Heading Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-16"
        >
          <span className="rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold text-blue-600 transition-colors duration-300 dark:bg-blue-900/30 dark:text-blue-400 sm:px-5 sm:py-2 sm:text-sm">
            Compare Plans
          </span>

          <h2 className="mt-4 text-2xl font-bold text-black transition-colors duration-300 dark:text-white sm:mt-6 sm:text-4xl lg:text-5xl">
            Find the Right Plan{" "}
            <span className="block text-blue-600 dark:text-blue-400">
              For Your Business
            </span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600 transition-colors duration-300 dark:text-slate-300 sm:mt-5 sm:text-base sm:leading-7 lg:text-lg">
            Compare our pricing plans and choose the one that best fits your
            accounting, taxation, and compliance requirements.
          </p>
        </motion.div>

        {/* Responsive Table Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-2xl border border-slate-200 shadow-xl transition-colors duration-300 dark:border-slate-800 dark:bg-black sm:rounded-3xl"
        >
          <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <table className="w-full min-w-[580px] border-collapse text-left">
              <thead>
                <tr className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                  {/* Sticky First Column Header */}
                  <th className="sticky left-0 z-20 bg-blue-600 px-4 py-4 text-xs font-semibold shadow-md sm:px-8 sm:py-6 sm:text-base">
                    Features
                  </th>

                  <th className="px-4 py-4 text-center text-xs font-semibold sm:px-8 sm:py-6 sm:text-base">
                    Starter
                  </th>

                  <th className="bg-blue-800/90 px-4 py-4 text-center text-xs font-semibold sm:px-8 sm:py-6 sm:text-base">
                    Professional ⭐
                  </th>

                  <th className="px-4 py-4 text-center text-xs font-semibold sm:px-8 sm:py-6 sm:text-base">
                    Enterprise
                  </th>
                </tr>
              </thead>

              <tbody>
                {comparisonData.map((item, index) => {
                  const isEven = index % 2 === 0;
                  const rowBgClass = isEven
                    ? "bg-white dark:bg-slate-950"
                    : "bg-slate-50/70 dark:bg-black/60";

                  return (
                    <tr
                      key={index}
                      className={`transition-colors duration-200 hover:bg-blue-50/60 dark:hover:bg-slate-900 ${rowBgClass}`}
                    >
                      {/* Sticky Feature Title Cell */}
                      <td
                        className={`sticky left-0 z-10 border-b border-slate-200 ${rowBgClass} px-4 py-3.5 text-xs font-semibold text-slate-800 shadow-sm transition-colors duration-300 dark:border-slate-800 dark:text-slate-200 sm:px-8 sm:py-5 sm:text-sm`}
                      >
                        {item.feature}
                      </td>

                      {/* Starter Status */}
                      <td className="border-b border-slate-200 px-4 py-3.5 text-center dark:border-slate-800 sm:px-8 sm:py-5">
                        {item.starter ? (
                          <FaCheck className="mx-auto text-xs text-green-500 sm:text-sm" />
                        ) : (
                          <FaTimes className="mx-auto text-xs text-red-400 sm:text-sm" />
                        )}
                      </td>

                      {/* Professional Status */}
                      <td className="border-b border-blue-100 bg-blue-50/80 text-center dark:border-blue-900/50 dark:bg-blue-900/20 sm:px-8 sm:py-5">
                        {item.professional ? (
                          <FaCheck className="mx-auto text-xs text-green-500 sm:text-sm" />
                        ) : (
                          <FaTimes className="mx-auto text-xs text-red-400 sm:text-sm" />
                        )}
                      </td>

                      {/* Enterprise Status */}
                      <td className="border-b border-slate-200 px-4 py-3.5 text-center dark:border-slate-800 sm:px-8 sm:py-5">
                        {item.enterprise ? (
                          <FaCheck className="mx-auto text-xs text-green-500 sm:text-sm" />
                        ) : (
                          <FaTimes className="mx-auto text-red-400 text-xs sm:text-sm" />
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Bottom Banner Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 rounded-2xl bg-blue-50 p-6 text-center transition-colors duration-300 dark:border dark:border-slate-800 dark:bg-black sm:mt-12 sm:p-8"
        >
          <h3 className="text-lg font-bold text-black transition-colors duration-300 dark:text-white sm:text-2xl">
            Need a Custom Solution?
          </h3>

          <p className="mx-auto mt-2.5 max-w-2xl text-xs leading-5 text-slate-600 transition-colors duration-300 dark:text-slate-300 sm:mt-4 sm:text-base sm:leading-7">
            Every business is unique. Contact our Chartered Accountants for a
            customized accounting, taxation, GST, or compliance package that
            perfectly matches your business needs.
          </p>

          <button className="mt-5 w-full rounded-xl bg-blue-600 px-7 py-3 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:bg-blue-700 hover:shadow-lg sm:mt-6 sm:w-auto sm:px-8 sm:py-3.5 sm:text-sm">
            Request Custom Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
}