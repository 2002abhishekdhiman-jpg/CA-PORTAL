"use client";

import React from "react";
import { motion } from "framer-motion";

const steps = [
  "Client",
  "Return Info",
  "Invoices",
  "Calculation",
  "Preview",
  "File",
];

export default function ProgressStepper({ currentStep }) {
  return (
    <div className="w-full">
      {/* Progress Line */}
      <div className="relative w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-full">
        <motion.div
          initial={{ width: 0 }}
          animate={{
            width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
          }}
          transition={{ duration: 0.4 }}
          className="absolute left-0 top-0 h-1 bg-green-600 rounded-full"
        />
      </div>

      {/* Steps */}
      <div className="relative flex justify-between -mt-3">
        {steps.map((step, index) => {
          const active = currentStep > index;

          return (
            <div
              key={step}
              className="flex flex-col items-center"
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-4
                  ${active
                    ? "bg-green-600 border-green-600 text-white"
                    : "bg-white dark:bg-black border-slate-300 dark:border-slate-600 text-slate-500"
                  }`}
              >
                {index + 1}
              </div>

              <span className="text-xs mt-2 text-center">
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}