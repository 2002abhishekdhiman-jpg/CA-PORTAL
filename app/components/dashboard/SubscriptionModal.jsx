"use client";

import { X, CheckCircle, CreditCard, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

export default function SubscriptionModal({
  open,
  onClose,
  onSuccess,
  subscription
}) {
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("Professional");

  const PLANS = [
    {
      id: "Starter",
      name: "Starter",
      price: 499,
      description: "Perfect for individual CAs",
      features: [
        "GST Returns",
        "Income Tax Returns",
        "Meetings",
        "Reports",
      ],
    },
    {
      id: "Professional",
      name: "Professional",
      price: 999,
      popular: true,
      description: "Most Popular Choice",
      features: [
        "Everything in Starter",
        "TDS Management",
        "ROC Compliance",
        "Accounting",
        "Unlimited Documents",
        "Priority Support",
      ],
    },
    {
      id: "Enterprise",
      name: "Enterprise",
      price: 2499,
      description: "For CA Firms & Teams",
      features: [
        "Everything in Professional",
        "AI Assistant",
        "Unlimited Team Members",
        "API Access",
        "White Label",
        "Dedicated Support",
      ],
    },
  ];

  const currentPlan = useMemo(
    () => PLANS.find((p) => p.id === selectedPlan),
    [selectedPlan]
  );

  if (!open) return null;

  const handlePayment = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setPaymentSuccess(true);
      onSuccess(selectedPlan);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-6xl max-h-[90vh] rounded-3xl bg-white dark:bg-slate-900 shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between px-8 py-6">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                Choose Your Plan
              </h2>
              <p className="mt-2 text-slate-500 dark:text-slate-400">
                Upgrade your CA Dashboard and unlock premium features.
              </p>
            </div>
            <button
              onClick={onClose}
              className="rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <X  className="rounded-xl p-2 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-white transition" size={50} />
            </button>
          </div>
        </div>
        {!paymentSuccess ? (
          <>
            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-8 py-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {PLANS.map((plan) => {
                  const isCurrentPlan = subscription?.plan === plan.id;
                  return (
                    <div
                      key={plan.id}
                      onClick={() => {
                        if (subscription?.plan !== plan.id) {
                          setSelectedPlan(plan.id);
                        }
                      }}
                      className={`relative cursor-pointer rounded-3xl border-2 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl
                    ${selectedPlan === plan.id
                          ? "border-blue-600 bg-blue-50 dark:bg-blue-950/30"
                          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                        }`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 text-white px-4 py-1 text-xs font-semibold flex items-center gap-1">
                          <Sparkles size={14} />
                          Most Popular
                        </div>
                      )}
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                        {plan.name}
                      </h3>
                      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                        {plan.description}
                      </p>
                      <div className="mt-6">
                        <div className="text-5xl font-bold text-slate-900 dark:text-white">
                          ₹{plan.price}
                        </div>
                        <div className="text-slate-500 dark:text-slate-400">
                          per month
                        </div>
                      </div>
                      <div className="mt-8 space-y-3">
                        {plan.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-3 text-slate-700 dark:text-slate-300"
                          >
                            <CheckCircle
                              size={18}
                              className="text-green-500 flex-shrink-0"
                            />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      {isCurrentPlan ? (
                        <div className="mt-8 rounded-xl bg-green-600 text-white py-3 text-center font-semibold">
                          Current Plan
                        </div>
                      ) : selectedPlan === plan.id ? (
                        <div className="mt-8 rounded-xl bg-blue-600 text-white py-3 text-center font-semibold">
                          Selected Plan
                        </div>
                      ) : null}
                    </div>
                  )
                })}
              </div>
            </div>
            {/* Footer */}
            <div className="sticky bottom-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Selected Plan
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {currentPlan.name}
                  </h3>
                  <p className="text-blue-600 font-semibold">
                    ₹{currentPlan.price}/month
                  </p>
                </div>
                <button
                  onClick={handlePayment}
                  disabled={loading || subscription?.plan === selectedPlan}
                  className={`w-full md:w-auto min-w-[260px] rounded-2xl py-4 px-8 font-semibold transition-all duration-300 flex items-center justify-center gap-2
                  ${subscription?.plan === selectedPlan
                      ? "bg-slate-400 cursor-not-allowed text-white"
                      : "bg-blue-600 hover:bg-blue-700 text-white"
                    }`}
                >
                  {loading ? (
                    <>
                      <div className="h-5 w-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      Processing Payment...
                    </>
                  ) : (
                    <>
                      {loading ? (
                        <>
                          <div className="h-5 w-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                          Processing Payment...
                        </>
                      ) : subscription?.plan === selectedPlan ? (
                        "Current Plan"
                      ) : (
                        <>
                          <CreditCard size={20} />
                          Continue with {currentPlan.name} • ₹{currentPlan.price}
                        </>
                      )}
                    </>
                  )}
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center p-10">
            <div className="text-center">
              <div className="mx-auto w-24 h-24 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <CheckCircle
                  size={60}
                  className="text-green-600"
                />
              </div>
              <h2 className="mt-8 text-3xl font-bold text-slate-900 dark:text-white">
                Payment Successful 🎉
              </h2>
              <p className="mt-3 text-slate-500 dark:text-slate-400">
                Welcome to the{" "}
                <span className="font-semibold text-blue-600">
                  {selectedPlan}
                </span>{" "}
                plan.
              </p>
              <button
                onClick={onClose}
                className="mt-8 rounded-2xl bg-green-600 hover:bg-green-700 px-10 py-4 text-white font-semibold transition-all"
              >Go to Dashboard</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}