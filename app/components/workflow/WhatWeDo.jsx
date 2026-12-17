"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/app/context/ThemeContext"; // Adjust path if needed

const services = [
  {
    title: "Taxation & Compliance",
    items: [
      "Income Tax, GST, TDS planning and filing",
      "Tax audit and regular compliance support"
    ],
    description:
      "We help individuals and businesses with tax planning, compliance, and filing. Our goal is to ensure full legal compliance while maximizing tax savings."
  },
  {
    title: "Audit & Assurance",
    items: [
      "Statutory, internal, and cost audit",
      "Financial statement verification"
    ],
    description:
      "Our CA team conducts comprehensive audits and verifies financial statements, ensuring they meet all legal and regulatory standards."
  },
  {
    title: "Financial Reporting & Advisory",
    items: [
      "Budgeting, forecasting, and financial analysis",
      "Business advisory and investment planning"
    ],
    description:
      "We provide clear financial reporting and strategic advisory to support growth, investment decisions, and risk management."
  },
  {
    title: "Company Formation & Corporate Services",
    items: [
      "New company registration, LLP, and Pvt Ltd",
      "Annual filings and ROC compliance"
    ],
    description:
      "From company setup to ongoing corporate compliance, we handle registrations, filings, and all related statutory requirements."
  }
];

const processSteps = [
  {
    step: 1,
    title: "Share Your Details",
    text: "You share your documents and basic financial information with us."
  },
  {
    step: 2,
    title: "Analysis",
    text: "We analyze your financials, tax status, and compliance requirements."
  },
  {
    step: 3,
    title: "Planning & Execution",
    text: "We suggest a plan, prepare returns, or perform audits as needed."
  },
  {
    step: 4,
    title: "Filing & Guidance",
    text: "We file necessary forms and guide you on ongoing compliance."
  }
];

export default function WhatWeDo() {
  const { darkMode } = useTheme();

  const isDark = darkMode === true;

  return (
    <div
      className={[
        "min-h-screen",
        "transition-colors duration-300",
        isDark ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      ].join(" ")}
      aria-labelledby="services-page-title"
    >
      {/* Header / Title */}
      <section className="px-6 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-5xl mx-auto"
        >
          <h1
            id="services-page-title"
            className={[
              "text-3xl md:text-4xl font-bold tracking-tight",
              isDark ? "text-white" : "text-gray-900"
            ].join(" ")}
          >
            Our Services
          </h1>
          <p
            className={[
              "mt-4 text-base md:text-lg",
              isDark ? "text-gray-300" : "text-gray-600"
            ].join(" ")}
          >
            Professional Chartered Accountant services for individuals, startups,
            and businesses. From taxation and audit to advisory and corporate
            compliance, we support your financial growth with clarity and care.
          </p>
        </motion.div>
      </section>

      {/* Our Services Grid */}
      <section className="px-6 pb-16 md:pb-20">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className={[
              "text-2xl md:text-3xl font-semibold mb-8",
              isDark ? "text-white" : "text-gray-900"
            ].join(" ")}
          >
            What We Do
          </motion.h2>

          <div
            className={[
              "grid gap-6",
              "grid-cols-1",
              "md:grid-cols-2"
            ].join(" ")}
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08
                }}
                whileHover={{ y: -4 }}
                className={[
                  "rounded-lg p-6",
                  "shadow-sm hover:shadow-md",
                  "transition-shadow duration-300",
                  isDark
                    ? "bg-gray-800 border border-gray-700"
                    : "bg-white border border-gray-200"
                ].join(" ")}
              >
                <h3
                  className={[
                    "text-xl font-semibold mb-3"
                  ].join(" ")}
                >
                  {service.title}
                </h3>

                <ul className="space-y-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className={[
                        "flex items-start gap-2",
                        isDark ? "text-gray-300" : "text-gray-700"
                      ].join(" ")}
                    >
                      <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-current" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p
                  className={[
                    "mt-4 text-sm leading-relaxed",
                    isDark ? "text-gray-400" : "text-gray-600"
                  ].join(" ")}
                >
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Help You / Why Choose Us */}
      <section className="px-6 pb-16 md:pb-20">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className={[
              "text-2xl md:text-3xl font-semibold mb-8",
              isDark ? "text-white" : "text-gray-900"
            ].join(" ")}
          >
            How We Help You
          </motion.h2>

          <div
            className={[
              "grid gap-5",
              "grid-cols-1",
              "md:grid-cols-3"
            ].join(" ")}
          >
            {[
              {
                title: "Tax & Compliance",
                text: "If your GST is not filed on time, we manage full compliance so you stay safe from penalties."
              },
              {
                title: "Business Growth",
                text: "If you want to grow your business, we provide financial planning, budgeting, and strategic advisory."
              },
              {
                title: "Audit Support",
                text: "If you are worried about audits, we handle proper audit, reporting, and documentation with clarity."
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06
                }}
                whileHover={{ y: -3 }}
                className={[
                  "rounded-lg p-5",
                  "shadow-sm hover:shadow-md",
                  "transition-shadow duration-300",
                  isDark
                    ? "bg-gray-800 border border-gray-700"
                    : "bg-white border border-gray-200"
                ].join(" ")}
              >
                <h3
                  className={[
                    "text-lg font-semibold mb-2"
                  ].join(" ")}
                >
                  {item.title}
                </h3>
                <p
                  className={[
                    "text-sm leading-relaxed",
                    isDark ? "text-gray-300" : "text-gray-700"
                  ].join(" ")}
                >
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="px-6 pb-16 md:pb-24">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className={[
              "text-2xl md:text-3xl font-semibold mb-8",
              isDark ? "text-white" : "text-gray-900"
            ].join(" ")}
          >
            Our Process
          </motion.h2>

          <div
            className={[
              "grid gap-5",
              "grid-cols-1",
              "sm:grid-cols-2"
            ].join(" ")}
          >
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06
                }}
                className={[
                  "flex gap-4",
                  "rounded-lg p-5",
                  isDark
                    ? "bg-gray-800 border border-gray-700"
                    : "bg-white border border-gray-200"
                ].join(" ")}
              >
                <div
                  className={[
                    "flex-none",
                    "flex items-center justify-center",
                    "h-10 w-10 rounded-full",
                    "font-semibold",
                    isDark
                      ? "bg-gray-700 text-white"
                      : "bg-gray-900 text-white"
                  ].join(" ")}
                >
                  {step.step}
                </div>
                <div>
                  <h4
                    className={[
                      "text-base font-semibold mb-1"
                    ].join(" ")}
                  >
                    {step.title}
                  </h4>
                  <p
                    className={[
                      "text-sm leading-relaxed",
                      isDark ? "text-gray-300" : "text-gray-700"
                    ].join(" ")}
                  >
                    {step.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}