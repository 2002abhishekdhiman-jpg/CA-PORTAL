import React from "react";

const IncomeStep = ({
  incomeTaxItem,
  setIncomeTaxItem
}) => {

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-8 transition-all duration-300">

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            Income Details
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Enter your income and deduction details for tax calculation.
          </p>
        </div>

        <div className="hidden md:flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 dark:bg-green-900/30">
          <span className="text-xl">💰</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Gross Income */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Gross Income
          </label>

          <input
            type="number"
            placeholder="Enter Gross Income"
            value={incomeTaxItem?.grossIncome || ""}
            onChange={(e) =>
              setIncomeTaxItem((prev) => ({
                ...prev,
                grossIncome: e.target.value,
              }))
            }
            className="
          w-full
          rounded-2xl
          border border-slate-300 dark:border-slate-600
          bg-white dark:bg-black
          px-4 py-3
          text-slate-900 dark:text-white
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          shadow-sm
          transition-all duration-300
          focus:outline-none
          focus:ring-4 focus:ring-blue-500/20
          focus:border-blue-500
        "
          />
        </div>

        {/* Deductions */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Deductions
          </label>

          <input
            type="number"
            placeholder="Enter Deductions"
            value={incomeTaxItem?.deductions || ""}
            onChange={(e) =>
              setIncomeTaxItem((prev) => ({
                ...prev,
                deductions: e.target.value,
              }))
            }
            className="
          w-full
          rounded-2xl
          border border-slate-300 dark:border-slate-600
          bg-white dark:bg-black
          px-4 py-3
          text-slate-900 dark:text-white
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          shadow-sm
          transition-all duration-300
          focus:outline-none
          focus:ring-4 focus:ring-blue-500/20
          focus:border-blue-500
        "
          />
        </div>

      </div>

      {/* Summary */}
      <div className="mt-8 rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 p-5">

        <div className="flex items-center justify-between">

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Estimated Taxable Income
            </p>

            <h3 className="mt-1 text-3xl font-bold text-blue-600 dark:text-blue-400">
              ₹{" "}
              {(
                Number(incomeTaxItem?.grossIncome || 0) -
                Number(incomeTaxItem?.deductions || 0)
              ).toLocaleString("en-IN")}
            </h3>
          </div>

          <div className="hidden md:flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-800 text-2xl">
            📊
          </div>

        </div>

      </div>

    </div>
  )
}

export default IncomeStep;