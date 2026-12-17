import React from 'react'

const ClientDetailsStep = ({
  item,
  setItem,
  module,
}) => {
  return (
    <>
      {/* Client Details */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black shadow-lg p-6 transition-all duration-300">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Client Details
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Verify client information before proceeding.
            </p>
          </div>

          <div className="h-12 w-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
            <span className="text-xl">👤</span>
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Client Name */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 p-4 hover:shadow-md transition-all duration-300">
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Client Name
            </p>

            <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
              {item?.clientName || "-"}
            </p>
          </div>

          {/* GSTIN */}
          {item?.gstin && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 p-4 hover:shadow-md transition-all duration-300">
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                GSTIN
              </p>

              <p className="mt-2 font-semibold text-slate-900 dark:text-white break-all">
                {item.gstin}
              </p>
            </div>
          )}

          {/* PAN */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 p-4 hover:shadow-md transition-all duration-300">
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              PAN Number
            </p>

            <p className="mt-2 font-semibold text-slate-900 dark:text-white">
              {item?.pan || "-"}
            </p>
          </div>

          {/* Status */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 p-4 hover:shadow-md transition-all duration-300">
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Status
            </p>

            <span className="inline-flex items-center mt-3 rounded-full bg-green-100 dark:bg-green-900/30 px-4 py-1.5 text-sm font-semibold text-green-700 dark:text-green-400">
              ● {item?.status || "Pending"}
            </span>
          </div>

        </div>

      </div>

      {/* Return Information */}
      {module === "gst" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black shadow-lg p-6 transition-all duration-300">

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Return Information
              </h3>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Select the GST return details before proceeding.
              </p>
            </div>

            <div className="h-12 w-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <span className="text-xl">📑</span>
            </div>
          </div>

          {/* Form */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Financial Year */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Financial Year
              </label>

              <select
                value={item?.financialYear || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    financialYear: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-3 shadow-sm transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none"
              >
                <option value="">Select Financial Year</option>
                <option value="2025-26">2025-26</option>
                <option value="2026-27">2026-27</option>
                <option value="2027-28">2027-28</option>
              </select>
            </div>

            {/* Return Period */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Return Period
              </label>

              <select
                value={item?.returnPeriod || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    returnPeriod: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-3 shadow-sm transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none"
              >
                {[
                  "April",
                  "May",
                  "June",
                  "July",
                  "August",
                  "September",
                  "October",
                  "November",
                  "December",
                  "January",
                  "February",
                  "March",
                ].map((month) => (
                  <option key={month} value={month}>
                    {month}
                  </option>
                ))}
              </select>
            </div>

            {/* Return Type */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Return Type
              </label>

              <select
                value={item?.returnType || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    returnType: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-3 shadow-sm transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none"
              >
                <option value="GSTR-1">GSTR-1</option>
                <option value="GSTR-3B">GSTR-3B</option>
                <option value="GSTR-4">GSTR-4</option>
                <option value="GSTR-9">GSTR-9</option>
                <option value="CMP-08">CMP-08</option>
              </select>
            </div>

          </div>

        </div>
      )}

      {module === "incomeTax" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black shadow-lg p-6 transition-all duration-300">

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Income Tax Information
              </h3>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Select the assessment year and Income Tax Return details.
              </p>
            </div>

            <div className="h-12 w-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <span className="text-xl">💰</span>
            </div>
          </div>

          {/* Form */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Assessment Year */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Assessment Year
              </label>

              <select
                value={item?.assessmentYear || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    assessmentYear: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-3 shadow-sm transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option value="">Select Assessment Year</option>
                <option value="2026-27">2026-27</option>
                <option value="2027-28">2027-28</option>
              </select>
            </div>

            {/* Financial Year */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Financial Year
              </label>

              <select
                value={item?.financialYear || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    financialYear: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-3 shadow-sm transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option value="">Select Financial Year</option>
                <option value="2025-26">2025-26</option>
                <option value="2026-27">2026-27</option>
              </select>
            </div>

            {/* ITR Type */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                ITR Type
              </label>

              <select
                value={item?.itrType || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    itrType: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-3 shadow-sm transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option value="">Select ITR Type</option>
                <option value="ITR-1">ITR-1</option>
                <option value="ITR-2">ITR-2</option>
                <option value="ITR-3">ITR-3</option>
                <option value="ITR-4">ITR-4</option>
              </select>
            </div>

          </div>

        </div>
      )}

      {module === "tds" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black shadow-lg p-6 transition-all duration-300">

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                TDS Return Information
              </h3>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Configure the TDS return details before calculation and filing.
              </p>
            </div>

            <div className="h-12 w-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <span className="text-xl">📄</span>
            </div>
          </div>

          {/* Form */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Financial Year */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Financial Year
              </label>

              <select
                value={item?.financialYear || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    financialYear: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-3 shadow-sm transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option value="">Select Financial Year</option>
                <option value="2025-26">2025-26</option>
                <option value="2026-27">2026-27</option>
                <option value="2027-28">2027-28</option>
              </select>
            </div>

            {/* Quarter */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Quarter
              </label>

              <select
                value={item?.quarter || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    quarter: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-3 shadow-sm transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option value="">Select Quarter</option>
                <option value="Q1 (Apr - Jun)">Q1 (Apr - Jun)</option>
                <option value="Q2 (Jul - Sep)">Q2 (Jul - Sep)</option>
                <option value="Q3 (Oct - Dec)">Q3 (Oct - Dec)</option>
                <option value="Q4 (Jan - Mar)">Q4 (Jan - Mar)</option>
              </select>
            </div>

            {/* Return Type */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Return Type
              </label>

              <select
                value={item?.returnType || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    returnType: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white px-4 py-3 shadow-sm transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option value="">Select Return Type</option>
                <option value="24Q">24Q - Salary</option>
                <option value="26Q">26Q - Domestic Payments</option>
                <option value="27Q">27Q - Foreign Payments</option>
                <option value="27EQ">27EQ - TCS Return</option>
              </select>
            </div>

          </div>

        </div>
      )}

      {/* ROC  */}

      {module === "roc" && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 shadow-xl p-8 transition-all duration-300">

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                ROC Filing Information
              </h3>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Select ROC filing details for this return
              </p>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
              <span className="text-2xl">🏢</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Financial Year */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Financial Year
              </label>

              <select
                value={item?.financialYear || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    financialYear: e.target.value,
                  })
                }
                className="
          w-full rounded-2xl
          border border-slate-300 dark:border-slate-600
          bg-white dark:bg-slate-900
          text-slate-900 dark:text-white
          px-4 py-3
          shadow-sm
          transition-all duration-300
          focus:border-indigo-500
          focus:ring-4
          focus:ring-indigo-500/20
          outline-none
        "
              >
                <option value="">Select Financial Year</option>
                <option value="2025-26">2025-26</option>
                <option value="2026-27">2026-27</option>
                <option value="2027-28">2027-28</option>
              </select>
            </div>

            {/* ROC Form */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                ROC Form
              </label>

              <select
                value={item?.rocForm || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    rocForm: e.target.value,
                  })
                }
                className="
          w-full rounded-2xl
          border border-slate-300 dark:border-slate-600
          bg-white dark:bg-slate-900
          text-slate-900 dark:text-white
          px-4 py-3
          shadow-sm
          transition-all duration-300
          focus:border-indigo-500
          focus:ring-4
          focus:ring-indigo-500/20
          outline-none
        "
              >
                <option value="">Select ROC Form</option>
                <option value="AOC-4">AOC-4</option>
                <option value="MGT-7">MGT-7</option>
                <option value="ADT-1">ADT-1</option>
                <option value="DIR-3 KYC">DIR-3 KYC</option>
                <option value="PAS-3">PAS-3</option>
              </select>
            </div>

            {/* Due Date */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Due Date
              </label>

              <input
                type="date"
                value={item?.dueDate || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    dueDate: e.target.value,
                  })
                }
                className="
          w-full rounded-2xl
          border border-slate-300 dark:border-slate-600
          bg-white dark:bg-slate-900
          text-slate-900 dark:text-white
          px-4 py-3
          shadow-sm
          transition-all duration-300
          focus:border-indigo-500
          focus:ring-4
          focus:ring-indigo-500/20
          outline-none
        "
              />
            </div>

          </div>

        </div>
      )}
    </>
  )
}

export default ClientDetailsStep