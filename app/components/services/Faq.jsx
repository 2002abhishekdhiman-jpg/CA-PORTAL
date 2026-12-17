import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from 'lucide-react';

// Single Accordion Item Component for smooth state management
const FAQItem = ({ faq, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:border-blue-500 hover:shadow-xl dark:border-slate-700 dark:bg-black dark:hover:border-blue-400"
    >
      {/* Accordion Header / Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full cursor-pointer items-center justify-between px-6 py-5 text-left text-lg font-semibold text-black transition-colors duration-300 dark:text-white"
      >
        <span className="pr-4">{faq.q}</span>

        {/* Plus / Minus Icon with smooth rotation */}
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-colors dark:bg-blue-900/40 dark:text-blue-400"
        >
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </motion.span>
      </button>

      {/* Smooth Animated Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-1">
              <p className="leading-8 text-slate-600 transition-colors duration-300 dark:text-slate-300">
                {faq.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Faq = () => {
  const faqs = [
    {
      q: "How can I register my company?",
      a: "Our experts help you with documentation, filing and complete registration process.",
    },
    {
      q: "Do you provide GST filing services?",
      a: "Yes, we provide GST registration, monthly returns and compliance support.",
    },
    {
      q: "Can you manage accounting for my business?",
      a: "Yes, our team handles bookkeeping, reports and financial management.",
    },
    {
      q: "How quickly can you complete the work?",
      a: "Depending on the service type, we provide fast and reliable turnaround time.",
    },
  ];

  return (
    <section className="bg-white py-24 transition-colors duration-300 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 50
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: .7
          }}
          className="text-center">
          <p
            className="text-sm font-bold uppercase tracking-[4px] text-blue-600 transition-colors duration-300 dark:text-blue-400">
            Frequently Asked Questions
          </p>
          <h2
            className="mt-5 text-4xl font-extrabold leading-tight text-black transition-colors duration-300 dark:text-white md:text-6xl">
            Common Questions
            <span className="text-blue-600 dark:text-blue-400">
              {" "}Answered
            </span>
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 transition-colors duration-300 dark:text-slate-300">
            Everything you need to know about our
            tax and compliance services.
          </p>
        </motion.div>

        <div className="mt-14 space-y-5">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;