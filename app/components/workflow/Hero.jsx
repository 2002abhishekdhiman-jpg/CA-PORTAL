'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useTheme } from '@/app/context/ThemeContext';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const [activeStep, setActiveStep] = useState(0);
  const { darkMode } = useTheme();

  // GSAP refs
  const workflowStageRef = useRef(null);

  const workflowSteps = [
    {
      id: 1,
      title: "Client Onboarding & Consultation",
      subtitle: "Discovery & Strategic Planning",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      description:
        "We begin by analyzing your corporate profile, evaluating current financial structures, and defining precise operational requirements. A tailored project scope is established alongside a comprehensive document checklist.",
      tags: [
        "Corporate Profiling",
        "Scope Formulation",
        "Requirements Checklist",
      ],
      color: "from-blue-500 to-indigo-600",
    },

    {
      id: 2,
      title: "Secure Document Collection",
      subtitle: "Data Ingestion & Verification",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
      description:
        "All financial records, invoices, bank statements, and historical tax filings are securely aggregated through our encrypted portal. Our team performs meticulous data verification to ensure zero omissions.",
      tags: [
        "Encrypted Dropzone",
        "Statement Analysis",
        "Data Integrity Review",
      ],
      color: "from-cyan-500 to-blue-600",
    },

    {
      id: 3,
      title: "Financial Analysis & Computation",
      subtitle: "Core Execution & Optimization",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      ),
      description:
        "Our core accounting engine processes your data to finalize profit & loss statements and balance sheets. We implement advanced tax optimization strategies, leveraging legal deductions and running strict compliance audits.",
      tags: [
        "Tax Optimization",
        "Financial Structuring",
        "Regulatory Compliance",
      ],
      color: "from-purple-500 to-pink-600",
    },

    {
      id: 4,
      title: "Client Review & Approval",
      subtitle: "Transparency & Sign-off",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      description:
        "Prior to any official portal submission, a comprehensive draft report is presented to you for evaluation. Maintaining absolute transparency, we move forward only after securing your formal validation and digital sign-off.",
      tags: [
        "Draft Evaluation",
        "Executive Sign-off",
        "Granular Transparency",
      ],
      color: "from-amber-500 to-orange-600",
    },

    {
      id: 5,
      title: "E-Filing & Final Delivery",
      subtitle: "Successful Submission",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M5 13l4 4L19 7"
          />
        </svg>
      ),
      description:
        "Verified financial returns are electronically filed across designated government portals (Income Tax, GST, or MCA). Upon successful processing, official acknowledgment receipts are dispatched and securely archived.",
      tags: [
        "Statutory E-Filing",
        "Receipt Dispatch",
        "Secure Archiving",
      ],
      color: "from-emerald-500 to-teal-600",
    },
  ];

  /*
   * ============================================================
   * GSAP SCROLL TRIGGER
   * ============================================================
   */

  useEffect(() => {
    const stage = workflowStageRef.current;

    if (!stage) return;

    const ctx = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: stage,

        /*
         * IMPORTANT
         *
         * 120px means:
         * pehle page normal scroll karega.
         *
         * Jab workflow stage ka TOP viewport ke
         * 120px position par aa jayega,
         * tab workflow pin hoga.
         */
        start: "top 120px",

        /*
         * 5 steps × 150%
         */
        end: `+=${workflowSteps.length * 150}%`,

        /*
         * GSAP stage ko pin karega.
         */
        pin: true,

        /*
         * Smooth scroll progress.
         */
        scrub: 0.6,

        /*
         * Pin spacing maintain karega.
         */
        pinSpacing: true,

        /*
         * Resize ke baad positions recalculate.
         */
        invalidateOnRefresh: true,

        /*
         * STEP SNAP
         *
         * 5 steps => 4 intervals
         *
         * 0%
         * 25%
         * 50%
         * 75%
         * 100%
         */
        snap: {
          snapTo: 1 / (workflowSteps.length - 1),

          duration: {
            min: 0.25,
            max: 0.6,
          },

          delay: 0.05,
          ease: "power2.out",
        },

        /*
         * Scroll progress → active step
         */
        onUpdate: (self) => {
          const progress = self.progress;

          const step = Math.min(
            workflowSteps.length - 1,
            Math.round(
              progress * (workflowSteps.length - 1)
            )
          );

          setActiveStep((prev) => {
            if (prev === step) {
              return prev;
            }

            return step;
          });
        },
      });

      return () => {
        trigger.kill();
      };
    }, stage);

    return () => {
      ctx.revert();
    };
  }, [workflowSteps.length]);

  return (
    <div
      className={`min-h-screen pt-30 font-sans transition-colors duration-500 relative ${
        darkMode
          ? "bg-[#0b0f19] text-slate-100"
          : "bg-slate-50 text-slate-800"
      }`}
    >
      <main className="max-w-6xl mx-auto px-6 py-16 relative z-10">

        {/* ======================================================
            TITLE
        ====================================================== */}

        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold tracking-widest text-blue-500 uppercase px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
            Our Blueprint
          </span>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-4 mb-6">
            OUR{" "}
            <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              Workflow
            </span>
          </h1>

          <p
            className={`text-lg transition-colors duration-300 ${
              darkMode
                ? "text-slate-400"
                : "text-slate-600"
            }`}
          >
            Streamlining your financial planning and compliance
            through a transparent, secure, and structured process.
          </p>
        </div>

        {/* ======================================================
            PINNED WORKFLOW STAGE

            GSAP ONLY PINS THIS WRAPPER.
            React dynamically changes content inside it.
        ====================================================== */}

        <div
          ref={workflowStageRef}
          className="min-h-[calc(100vh-140px)] flex items-center"
        >
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* ==================================================
                LEFT — STEPS
            ================================================== */}

            <div className="lg:col-span-5 space-y-3">
              {workflowSteps.map((step, idx) => {
                const isSelected = activeStep === idx;

                return (
                  <button
                    key={step.id}
                    type="button"

                    /*
                     * IMPORTANT:
                     *
                     * NO onClick.
                     *
                     * Step sirf scroll ke through change hoga.
                     */

                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 relative group flex items-start space-x-4 ${
                      isSelected
                        ? darkMode
                          ? "bg-slate-800/60 border-blue-500/50 shadow-[0_0_25px_-5px_rgba(59,130,246,0.2)]"
                          : "bg-white border-blue-500 shadow-md"
                        : darkMode
                          ? "bg-black/40 border-slate-800/80 hover:bg-slate-800/30 hover:border-slate-700"
                          : "bg-white/60 border-slate-200 hover:bg-white hover:border-slate-300"
                    }`}
                  >
                    {/* Connector */}
                    {idx !== workflowSteps.length - 1 && (
                      <div
                        className={`absolute left-[38px] top-[68px] bottom-[-16px] w-0.5 pointer-events-none hidden lg:block ${
                          idx < activeStep
                            ? "bg-blue-500"
                            : darkMode
                              ? "bg-slate-800"
                              : "bg-slate-200"
                        }`}
                      />
                    )}

                    {/* Icon */}
                    <div
                      className={`p-2.5 rounded-xl shrink-0 transition-all duration-300 ${
                        isSelected
                          ? `bg-gradient-to-br ${step.color} text-white scale-105 shadow-lg`
                          : darkMode
                            ? "bg-slate-800 text-slate-400 group-hover:text-slate-200"
                            : "bg-slate-100 text-slate-500 group-hover:text-slate-700"
                      }`}
                    >
                      {step.icon}
                    </div>

                    {/* Text */}
                    <div className="space-y-1">
                      <span
                        className={`text-xs font-bold tracking-wider uppercase ${
                          isSelected
                            ? "text-blue-500"
                            : "text-slate-500"
                        }`}
                      >
                        Step 0{step.id}
                      </span>

                      <h3
                        className={`font-bold text-base sm:text-lg transition-colors duration-200 ${
                          isSelected
                            ? darkMode
                              ? "text-white"
                              : "text-black"
                            : darkMode
                              ? "text-slate-300"
                              : "text-slate-700"
                        }`}
                      >
                        {step.title}
                      </h3>

                      <p
                        className={`text-xs tracking-wide ${
                          darkMode
                            ? "text-slate-500"
                            : "text-slate-400"
                        }`}
                      >
                        {step.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* ==================================================
                RIGHT — PREVIEW
            ================================================== */}

            <div className="lg:col-span-7">
              <div
                className={`w-full rounded-3xl border backdrop-blur-md p-8 transition-all duration-500 min-h-[420px] flex flex-col justify-between overflow-hidden shadow-xl relative ${
                  darkMode
                    ? "bg-black/60 border-slate-800/80 shadow-black/40"
                    : "bg-white border-slate-200 shadow-slate-200/50"
                }`}
              >

                {/* Accent */}
                <div className="absolute top-0 left-0 right-0 h-1.5 overflow-hidden">
                  <div
                    className={`h-full w-full bg-gradient-to-r transition-all duration-500 ${workflowSteps[activeStep].color}`}
                  />
                </div>

                {/* Dynamic Content */}
                <div className="space-y-6">

                  <div className="flex justify-between items-start">

                    <div>
                      <span
                        className={`text-xs font-bold tracking-widest uppercase px-2.5 py-1 rounded bg-gradient-to-r ${workflowSteps[activeStep].color} text-white`}
                      >
                        Active Stage 0
                        {workflowSteps[activeStep].id}
                      </span>

                      <h2 className="text-2xl sm:text-3xl font-black mt-3 tracking-tight">
                        {workflowSteps[activeStep].title}
                      </h2>
                    </div>

                    {/* Decorative number */}
                    <span
                      className={`text-7xl font-black select-none pointer-events-none opacity-10 ${
                        darkMode
                          ? "text-white"
                          : "text-slate-400"
                      }`}
                    >
                      0{workflowSteps[activeStep].id}
                    </span>
                  </div>

                  {/* Description */}
                  <p
                    className={`text-base sm:text-lg leading-relaxed transition-colors duration-300 ${
                      darkMode
                        ? "text-slate-300"
                        : "text-slate-600"
                    }`}
                  >
                    {workflowSteps[activeStep].description}
                  </p>

                  {/* Tags */}
                  <div className="pt-2">
                    <h4
                      className={`text-xs font-bold tracking-wider uppercase mb-3 ${
                        darkMode
                          ? "text-slate-400"
                          : "text-slate-500"
                      }`}
                    >
                      Key Focus Points & Deliverables:
                    </h4>
                    <div className="flex flex-wrap gap-2.5">
                      {workflowSteps[activeStep].tags.map(
                        (tag, i) => (
                          <span
                            key={i}
                            className={`text-xs sm:text-sm px-3.5 py-1.5 rounded-xl font-medium border flex items-center space-x-1.5 ${
                              darkMode
                                ? "bg-slate-800/40 border-slate-800 text-slate-300"
                                : "bg-slate-50 border-slate-200 text-slate-700"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${workflowSteps[activeStep].color}`}
                            />
                            <span>{tag}</span>
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
                {/* ==================================================
                    PROGRESS
                ================================================== */}
                <div
                  className={`mt-8 pt-6 border-t ${
                    darkMode
                      ? "border-slate-800/80"
                      : "border-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span
                      className={
                        darkMode
                          ? "text-slate-500"
                          : "text-slate-400"
                      }
                    >
                      Project Execution Progress Bar
                    </span>
                    <span className="font-bold text-blue-500">
                      {(activeStep + 1) * 20}% Finished
                    </span>
                  </div>
                  <div
                    className={`w-full h-2 rounded-full overflow-hidden ${
                      darkMode
                        ? "bg-slate-800"
                        : "bg-slate-200"
                    }`}
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-500 bg-gradient-to-r ${workflowSteps[activeStep].color}`}
                      style={{
                        width: `${(activeStep + 1) * 20}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
      {/* ======================================================
          CSS ANIMATION
      ====================================================== */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateY(10px);
                filter: blur(2px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
                filter: blur(0);
              }
            }
            .animate-fade-in {
              animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            }
          `,
        }}
      />
    </div>
  );
}