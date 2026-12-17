import React from "react";

const ITRDetailsStep = ({
  incomeTaxItem,
  setIncomeTaxItem,
}) => {

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-8 transition-all duration-300">

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            ITR Details
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Enter Income Tax Return information
          </p>
        </div>

        <div className="hidden md:flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-900/30">
          <span className="text-xl">📑</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* ITR Type */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            ITR Type
          </label>

          <select
            value={incomeTaxItem?.itrType || ""}
            onChange={(e) =>
              setIncomeTaxItem((prev) => ({
                ...prev,
                itrType: e.target.value,
              }))
            }
            className="
          w-full rounded-2xl
          border border-slate-300 dark:border-slate-600
          bg-white dark:bg-black
          px-4 py-3
          text-slate-900 dark:text-white
          shadow-sm
          transition-all duration-300
          focus:border-blue-500
          focus:ring-4 focus:ring-blue-500/20
          focus:outline-none
        "
          >
            <option value="ITR-1">ITR-1</option>
            <option value="ITR-2">ITR-2</option>
            <option value="ITR-3">ITR-3</option>
            <option value="ITR-4">ITR-4</option>
          </select>
        </div>

        {/* Assessment Year */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Assessment Year
          </label>

          <input
            type="text"
            placeholder="2026-27"
            value={incomeTaxItem?.assessmentYear || ""}
            onChange={(e) =>
              setIncomeTaxItem((prev) => ({
                ...prev,
                assessmentYear: e.target.value,
              }))
            }
            className="
          w-full rounded-2xl
          border border-slate-300 dark:border-slate-600
          bg-white dark:bg-black
          px-4 py-3
          text-slate-900 dark:text-white
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          shadow-sm
          transition-all duration-300
          focus:border-blue-500
          focus:ring-4 focus:ring-blue-500/20
          focus:outline-none
        "
          />
        </div>

        {/* Financial Year */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Financial Year
          </label>

          <input
            type="text"
            placeholder="2025-26"
            value={incomeTaxItem?.financialYear || ""}
            onChange={(e) =>
              setIncomeTaxItem((prev) => ({
                ...prev,
                financialYear: e.target.value,
              }))
            }
            className="
          w-full rounded-2xl
          border border-slate-300 dark:border-slate-600
          bg-white dark:bg-black
          px-4 py-3
          text-slate-900 dark:text-white
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          shadow-sm
          transition-all duration-300
          focus:border-blue-500
          focus:ring-4 focus:ring-blue-500/20
          focus:outline-none
        "
          />
        </div>

      </div>
    </div>
  )
}

export default ITRDetailsStep;