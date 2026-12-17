"use client";

import { motion } from "framer-motion";
import {
  FaCheck,
  FaCrown,
  FaStar,
} from "react-icons/fa";

const plans = [
  {
    name: "Starter",
    price: "₹999",
    duration: "/Service",
    description:
      "Perfect for Individuals & Freelancers",

    features: [
      "Income Tax Return Filing",
      "Basic Tax Consultation",
      "Email Support",
      "Document Verification",
      "1 Year Record",
    ],

    popular: false,
  },

  {
    name: "Professional",
    price: "₹4,999",
    duration: "/Month",
    description:
      "Perfect for Startups & Small Businesses",

    features: [
      "GST Registration",
      "Monthly GST Returns",
      "Income Tax Filing",
      "Accounting Support",
      "ROC Compliance",
      "Dedicated CA Support",
      "Priority Assistance",
    ],

    popular: true,
  },

  {
    name: "Enterprise",
    price: "Custom",
    duration: "",

    description:
      "Best for Growing Companies",

    features: [
      "Dedicated Chartered Accountant",
      "Audit & Assurance",
      "Payroll Management",
      "Business Advisory",
      "ROC Compliance",
      "Accounting & Bookkeeping",
      "Unlimited Consultation",
    ],

    popular: false,
  },
];

export default function PricingCards() {

  const defaultPlans = [
    {
      name: "Basic Plan",
      description: "Essential taxation and compliance support for startups.",
      price: "₹1,999",
      duration: "/month",
      popular: false,
      features: [
        "GST Registration",
        "Monthly GST Return",
        "Income Tax Filing",
        "Email Support",
      ],
    },
    {
      name: "Professional Plan",
      description: "Complete accounting and tax management for growing businesses.",
      price: "₹4,999",
      duration: "/month",
      popular: true,
      features: [
        "Everything in Basic",
        "Dedicated CA Support",
        "TDS & Advance Tax",
        "Priority Call & Email Support",
      ],
    },
    {
      name: "Enterprise Plan",
      description: "Custom financial advisory and full-scale compliance.",
      price: "₹9,999",
      duration: "/month",
      popular: false,
      features: [
        "Everything in Professional",
        "Virtual CFO Support",
        "Quarterly Financial Audits",
        "24/7 Premium Support",
      ],
    },
  ];

  const displayPlans = plans.length > 0 ? plans : defaultPlans;

  return (
    <section className="bg-slate-50 py-16 transition-colors duration-300 dark:bg-slate-950 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
        >
          <span className="rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold text-blue-600 transition-colors duration-300 dark:bg-blue-900/30 dark:text-blue-300 sm:text-sm">
            Pricing Plans
          </span>

          <h2 className="mt-4 text-2xl font-bold text-black transition-colors duration-300 dark:text-white sm:text-4xl lg:text-5xl">
            Choose The Right Plan{" "}
            <span className="block text-blue-600 dark:text-blue-400">
              For Your Business
            </span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600 transition-colors duration-300 dark:text-slate-300 sm:mt-4 sm:text-base sm:leading-7">
            Flexible pricing plans designed for individuals, startups and enterprises
            with complete transparency.
          </p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 lg:items-center">
          {displayPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className={`relative overflow-hidden rounded-2xl border shadow-md transition-all duration-300 hover:shadow-xl ${plan.popular
                  ? "border-blue-600 bg-white ring-2 ring-blue-500/20 dark:border-blue-500 dark:bg-black dark:ring-blue-900/40 lg:-translate-y-2 lg:scale-105"
                  : "border-slate-200 bg-white dark:border-slate-800 dark:bg-black"
                }`}
            >
              {/* Popular Ribbon */}
              {plan.popular && (
                <div className="absolute right-0 top-0">
                  <div className="rounded-bl-xl bg-blue-600 px-3.5 py-1 text-xs font-semibold text-white shadow-md">
                    ⭐ Most Popular
                  </div>
                </div>
              )}

              {/* Compact Card Content */}
              <div className="p-6 sm:p-7">
                {/* Icon */}
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${plan.popular
                      ? "bg-blue-600 text-white"
                      : "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                    }`}
                >
                  {plan.popular ? <FaCrown size={22} /> : <FaStar size={20} />}
                </div>

                {/* Plan Name */}
                <h3 className="mt-4 text-xl font-bold text-black transition-colors duration-300 dark:text-white sm:text-2xl">
                  {plan.name}
                </h3>

                {/* Description */}
                <p className="mt-1.5 text-xs text-slate-500 transition-colors duration-300 dark:text-slate-400 sm:text-sm">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mt-5 flex items-baseline">
                  <span className="text-3xl font-extrabold text-black transition-colors duration-300 dark:text-white sm:text-4xl">
                    {plan.price}
                  </span>
                  <span className="ml-1.5 text-xs text-slate-500 transition-colors duration-300 dark:text-slate-400 sm:text-sm">
                    {plan.duration}
                  </span>
                </div>

                {/* Compact Divider */}
                <div className="my-5 h-px bg-slate-200 transition-colors duration-300 dark:bg-slate-800" />

                {/* Features List */}
                <div className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${plan.popular
                            ? "bg-blue-600"
                            : "bg-blue-100 dark:bg-blue-900/40"
                          }`}
                      >
                        <FaCheck
                          className={`text-[10px] ${plan.popular
                              ? "text-white"
                              : "text-blue-600 dark:text-blue-400"
                            }`}
                        />
                      </div>

                      <span className="text-xs text-slate-700 transition-colors duration-300 dark:text-slate-300 sm:text-sm">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Compact Button */}
                <button
                  className={`mt-6 w-full rounded-xl py-3 text-xs font-semibold transition-all duration-300 sm:text-sm ${plan.popular
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-blue-500/20"
                      : "border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-500 dark:text-blue-400 dark:hover:bg-blue-600 dark:hover:text-white"
                    }`}
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}