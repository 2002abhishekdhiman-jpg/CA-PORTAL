import React from 'react'

const CalculationStep = ({
  item,
  setItem,
  module,
  calculateGST,
  calculateIncomeTax,
  calculateTDS,
  calculateROCFee,
}) => {

  return (

    <>
      {module === "gst" && (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            GST Calculation
          </h3>
          <input
            type="number"
            placeholder="Taxable Value"
            value={item?.taxableValue || ""}
            onChange={(e) =>
              setItem((prev) => ({
                ...prev,
                taxableValue: Number(e.target.value)
              })
              )
            }
            className="
            w-full
            rounded-xl
            border
            border-slate-300
            dark:border-slate-600
            bg-white
            dark:bg-slate-900
            text-slate-900
            dark:text-white
            px-4
            py-3
            focus:ring-2
            focus:ring-blue-500
            focus:border-blue-500
            transition-all
            duration-300
            "
          />


          <button
            onClick={() => calculateGST(item)}
            className="
            rounded-xl
            bg-gradient-to-r
            from-blue-600
            to-cyan-600
            px-6
            py-3
            text-white
            font-semibold
            shadow-lg
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-blue-500/30
            active:scale-95
            "
          >
            Calculate GST
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* CGST */}
            <div className="rounded-xl border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20 p-5 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                CGST
              </p>

              <h3 className="mt-2 text-2xl font-bold text-green-600 dark:text-green-400">
                ₹ {item?.cgst || 0}
              </h3>
            </div>

            {/* SGST */}
            <div className="rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20 p-5 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                SGST
              </p>

              <h3 className="mt-2 text-2xl font-bold text-blue-600 dark:text-blue-400">
                ₹ {item?.sgst || 0}
              </h3>
            </div>

            {/* IGST */}
            <div className="rounded-xl border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/20 p-5 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                IGST
              </p>

              <h3 className="mt-2 text-2xl font-bold text-purple-600 dark:text-purple-400">
                ₹ {item?.igst || 0}
              </h3>
            </div>

          </div>

        </div>
      )}

      {module === "incomeTax" && (
        <div className="space-y-8">

          <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-8">

            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Income Tax Calculation
                </h3>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Review all tax calculations before filing your return.
                </p>
              </div>

              <div className="hidden md:flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-2xl">
                🧮
              </div>
            </div>

            {/* Calculation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {[
                {
                  label: "Gross Income",
                  value: item?.grossIncome || 0,
                  color: "blue",
                },
                {
                  label: "Other Income",
                  value: item?.otherIncome || 0,
                  color: "indigo",
                },
                {
                  label: "Deductions",
                  value: item?.deductions || 0,
                  color: "green",
                },
                {
                  label: "TDS Paid",
                  value: item?.tdsPaid || 0,
                  color: "purple",
                },
                {
                  label: "Taxable Income",
                  value: item?.taxableIncome || 0,
                  color: "orange",
                },
                {
                  label: "Income Tax",
                  value: item?.incomeTax || 0,
                  color: "red",
                },
                {
                  label: "Cess",
                  value: item?.cess || 0,
                  color: "cyan",
                },
              ].map((field) => (
                <div
                  key={field.label}
                  className="
            group
            rounded-2xl
            border border-slate-200 dark:border-slate-700
            bg-slate-50 dark:bg-black
            p-5
            transition-all duration-300
            hover:-translate-y-1
            hover:shadow-lg
            hover:border-blue-400
          "
                >
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {field.label}
                  </p>

                  <h4 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    ₹ {Number(field.value).toLocaleString("en-IN")}
                  </h4>
                </div>
              ))}

            </div>

            {/* Total Tax Summary */}
            <div className="mt-8 rounded-3xl border border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/20 p-6">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Total Tax Payable
                  </p>

                  <h2 className="mt-2 text-4xl font-extrabold text-blue-600 dark:text-blue-400">
                    ₹ {Number(item?.totalTax || 0).toLocaleString("en-IN")}
                  </h2>
                </div>

                <div className="hidden md:flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-800 text-4xl">
                  💰
                </div>

              </div>

            </div>

          </div>

          {/* Button */}
          <div className="flex justify-end">

            <button
              onClick={() => calculateIncomeTax(item)}
              className="
            group
            inline-flex
            items-center
            gap-3
            rounded-2xl
            bg-gradient-to-r
            from-blue-600
            to-cyan-600
            px-8
            py-4
            font-semibold
            text-white
            shadow-lg
            shadow-blue-500/30
            transition-all
            duration-300
            hover:-translate-y-1
            hover:scale-105
            hover:shadow-2xl
            hover:shadow-blue-500/40
            active:scale-95
          "
            >
              🧮 Calculate Tax
            </button>

          </div>

        </div>
      )}

      {module === "tds" && (
        <div className="space-y-6">

          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-6 transition-all duration-300">

            {/* Header */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                TDS Calculation Summary
              </h3>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Review payment details before calculating TDS.
              </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Payment Amount */}
              <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-black px-5 py-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-blue-500">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Payment Amount
                  </p>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">
                    ₹ {item?.paymentAmount?.toLocaleString() || 0}
                  </p>
                </div>

                <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-xl">
                  💰
                </div>
              </div>

              {/* TDS Rate */}
              <div className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-black px-5 py-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-green-500">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    TDS Rate
                  </p>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">
                    {item?.tdsRate || 0}%
                  </p>
                </div>

                <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center text-xl">
                  %
                </div>
              </div>

            </div>

            {/* Result */}
            <div className="mt-6 rounded-2xl border border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-6">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Total TDS Amount
                  </p>

                  <h2 className="mt-1 text-3xl font-bold text-blue-600 dark:text-blue-400">
                    ₹ {item?.tdsAmount?.toLocaleString() || 0}
                  </h2>
                </div>

                <div className="rounded-full bg-blue-100 dark:bg-blue-900/40 p-4 text-3xl">
                  🧾
                </div>

              </div>

            </div>

          </div>

          {/* Button */}
          <div className="flex justify-end">

            <button
              onClick={() => calculateTDS(item)}
              className="
        rounded-xl
        bg-gradient-to-r
        from-blue-600
        to-cyan-600
        px-8
        py-3
        font-semibold
        text-white
        shadow-lg
        transition-all
        duration-300
        hover:scale-105
        hover:shadow-blue-500/40
        active:scale-95
      "
            >
              Calculate TDS
            </button>

          </div>

        </div>
      )}

      {/* ROC  */}

      {module === "roc" && (
        <div className="space-y-6">

          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 
  bg-white dark:bg-slate-900 p-6">

            <h3 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
              ROC Fee Calculation
            </h3>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div className="flex items-center justify-between rounded-xl 
      bg-slate-50 dark:bg-black 
      border border-slate-200 dark:border-slate-700 
      px-5 py-4 transition-all duration-300 
      hover:shadow-md hover:border-blue-400">

                <span className="text-slate-600 dark:text-slate-300">
                  ROC Form
                </span>

                <span className="font-medium text-slate-900 dark:text-white">
                  {item?.rocForm || "-"}
                </span>

              </div>


              <div className="flex items-center justify-between rounded-xl 
      bg-slate-50 dark:bg-black 
      border border-slate-200 dark:border-slate-700 
      px-5 py-4 transition-all duration-300 
      hover:shadow-md hover:border-blue-400">

                <span className="text-slate-600 dark:text-slate-300">
                  Company Type
                </span>

                <span className="font-medium text-slate-900 dark:text-white">
                  {item?.companyType || "-"}
                </span>

              </div>


              <div className="flex items-center justify-between rounded-xl 
      bg-slate-50 dark:bg-black 
      border border-slate-200 dark:border-slate-700 
      px-5 py-4 transition-all duration-300 
      hover:shadow-md hover:border-blue-400">

                <span className="text-slate-600 dark:text-slate-300">
                  Authorized Capital
                </span>

                <span className="font-medium text-slate-900 dark:text-white">
                  ₹ {item?.authorizedCapital || 0}
                </span>

              </div>


              <div className="flex items-center justify-between rounded-xl 
      bg-slate-50 dark:bg-black 
      border border-slate-200 dark:border-slate-700 
      px-5 py-4 transition-all duration-300 
      hover:shadow-md hover:border-blue-400">

                <span className="text-slate-600 dark:text-slate-300">
                  Paid Up Capital
                </span>

                <span className="font-medium text-slate-900 dark:text-white">
                  ₹ {item?.paidUpCapital || 0}
                </span>

              </div>


              {/* ROC Fee */}
              <div className="md:col-span-2 flex justify-between items-center 
      rounded-xl bg-blue-50 dark:bg-blue-950/40 
      border border-blue-200 dark:border-blue-800 
      px-5 py-4">

                <span className="font-bold text-slate-800 dark:text-white">
                  ROC Fee
                </span>

                <span className="font-bold text-blue-600 dark:text-blue-400">
                  ₹ {item?.rocFee || 0}
                </span>

              </div>

            </div>

          </div>


          <div className="flex justify-end">

            <button
              onClick={() => calculateROCFee(item)}
              className="rounded-xl bg-blue-600 px-6 py-3 
      text-white font-medium
      hover:bg-blue-700 
      transition-all duration-300
      shadow-sm hover:shadow-md"
            >
              Calculate ROC Fee
            </button>

          </div>

        </div>
      )}
    </>
  )
}

export default CalculationStep