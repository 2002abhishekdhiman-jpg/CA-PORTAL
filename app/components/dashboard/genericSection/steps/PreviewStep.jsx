import React from 'react'


const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);


const PreviewStep = ({ item, module }) => {
  return (

    <>
      {module === "gst" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black shadow-lg p-6 transition-all duration-300">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-5 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                {module === "gst"
                  ? "GST Return Preview"
                  : "Income Tax Preview"}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Verify all details before filing.
              </p>
            </div>
            <div className="px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30">
              <span className="text-sm font-semibold text-green-700 dark:text-green-400">
                {item?.status || "Draft"}
              </span>
            </div>
          </div>
          {/* Basic Information */}
          <div className="grid md:grid-cols-2 gap-5">
            {[
              ["Client Name", item?.clientName || "-"],
              ["GSTIN", item?.gstin || "-"],
              ["Return Type", item?.returnType || "-"],
              ["Financial Year", item?.financialYear || "-"],
              ["Return Period", item?.returnPeriod || "-"],
              ["Status", item?.status || "-"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-4 transition-all duration-300 hover:shadow-md hover:border-blue-400"
              >
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {label}
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                  {value}
                </p>
              </div>
            ))}
          </div>
          {/* Divider */}
          <div className="my-8 border-t border-slate-200 dark:border-slate-700"></div>
          {/* Tax Summary */}
          <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-5">
            Tax Summary
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {/* Taxable Value */}
            <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-5 hover:shadow-lg transition-all duration-300">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Taxable Value
              </p>
              <h3 className="mt-2 text-2xl font-bold text-blue-600 dark:text-blue-400">
                ₹ {item?.taxableValue || 0}
              </h3>
            </div>
            {/* CGST */}
            <div className="rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-5 hover:shadow-lg transition-all duration-300">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                CGST
              </p>
              <h3 className="mt-2 text-2xl font-bold text-green-600 dark:text-green-400">
                ₹ {item?.cgst || 0}
              </h3>
            </div>
            {/* SGST */}
            <div className="rounded-xl bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-200 dark:border-cyan-800 p-5 hover:shadow-lg transition-all duration-300">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                SGST
              </p>
              <h3 className="mt-2 text-2xl font-bold text-cyan-600 dark:text-cyan-400">
                ₹ {item?.sgst || 0}
              </h3>
            </div>
            {/* IGST */}
            <div className="rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 p-5 hover:shadow-lg transition-all duration-300">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                IGST
              </p>
              <h3 className="mt-2 text-2xl font-bold text-purple-600 dark:text-purple-400">
                ₹ {item?.igst || 0}
              </h3>
            </div>
            {/* CESS */}
            <div className="rounded-xl bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 p-5 hover:shadow-lg transition-all duration-300">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                CESS
              </p>
              <h3 className="mt-2 text-2xl font-bold text-orange-600 dark:text-orange-400">
                ₹ {item?.cess || 0}
              </h3>
            </div>
            {/* Late Fee */}
            <div className="rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-5 hover:shadow-lg transition-all duration-300">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Late Fee
              </p>
              <h3 className="mt-2 text-2xl font-bold text-red-600 dark:text-red-400">
                ₹ {item?.lateFee || 0}
              </h3>
            </div>
          </div>
        </div>
      )}

      {module === "incomeTax" && (
        <>
          <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-8">

            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Income Tax Return Preview
                </h3>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Review your return details before filing.
                </p>
              </div>

              <div className="hidden md:flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 dark:bg-green-900/30 text-2xl">
                📄
              </div>
            </div>

            {/* Client Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-black p-5">
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Client Name
                </p>

                <h4 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                  {item?.clientName || "-"}
                </h4>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-black p-5">
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  PAN Number
                </p>

                <h4 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                  {item?.pan || "-"}
                </h4>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-black p-5">
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Assessment Year
                </p>

                <h4 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                  {item?.assessmentYear || "-"}
                </h4>
              </div>

              <div className="rounded-2xl border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20 p-5">
                <p className="text-xs uppercase tracking-wide text-green-600 dark:text-green-400">
                  Status
                </p>

                <h4 className="mt-2 text-lg font-bold text-green-600 dark:text-green-400">
                  {item?.status || "Draft"}
                </h4>
              </div>

            </div>

            {/* Divider */}
            <div className="my-8 border-t border-slate-200 dark:border-slate-700"></div>

            {/* Tax Summary */}
            <div>

              <h4 className="mb-5 text-xl font-semibold text-slate-900 dark:text-white">
                Tax Summary
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {[
                  {
                    label: "Gross Income",
                    value: formatCurrency(item?.grossIncome),
                  },
                  {
                    label: "Other Income",
                    value: formatCurrency(item?.otherIncome || 0),
                  },
                  {
                    label: "Deductions",
                    value: formatCurrency(item?.deductions || 0),
                  },
                  {
                    label: "TDS Paid",
                    value: formatCurrency(item?.tdsPaid || 0),
                  },
                  {
                    label: "Taxable Income",
                    value: formatCurrency(item?.taxableIncome || 0),
                  },
                ].map((field) => (
                  <div
                    key={field.label}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-black px-5 py-4 transition-all duration-300 hover:border-blue-400 hover:shadow-md"
                  >
                    <span className="font-medium text-slate-600 dark:text-slate-300">
                      {field.label}
                    </span>

                    <span className="font-bold text-slate-900 dark:text-white">
                      ₹ {field.value}
                    </span>
                  </div>
                ))}

              </div>

            </div>

            {/* Total Tax */}
            <div className="mt-8 rounded-3xl border border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/20 p-6">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Total Tax Payable
                  </p>

                  <h2 className="mt-2 text-4xl font-extrabold text-blue-600 dark:text-blue-400">
                    ₹ {formatCurrency(item?.totalTax || 0)}
                  </h2>
                </div>

                <div className="hidden md:flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-800 text-4xl">
                  💰
                </div>

              </div>

            </div>

          </div>
        </>
      )}

      {module === "tds" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-6 transition-all duration-300">

          {/* Header */}
          <div className="flex items-center justify-between mb-6">

            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                TDS Return Preview
              </h3>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Verify all details before filing the return.
              </p>
            </div>

            <span className="rounded-full bg-green-100 dark:bg-green-900/30 px-4 py-2 text-sm font-semibold text-green-700 dark:text-green-400">
              {item?.status || "Draft"}
            </span>

          </div>

          {/* Client Information */}
          <div className="mb-8">

            <h4 className="mb-4 text-lg font-semibold text-slate-800 dark:text-white">
              Client Information
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

              {[
                ["Client Name", item?.clientName],
                ["PAN", item?.pan],
                ["TAN", item?.tan],
                ["Return Type", item?.returnType],
                ["Financial Year", item?.financialYear],
                ["Quarter", item?.quarter],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-black p-4 transition-all duration-300 hover:shadow-md hover:border-blue-400"
                >
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {label}
                  </p>

                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {value || "-"}
                  </p>
                </div>
              ))}

            </div>

          </div>

          {/* Challan Details */}
          <div className="mb-8">

            <h4 className="mb-4 text-lg font-semibold text-slate-800 dark:text-white">
              Challan Details
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {[
                ["Challan Number", item?.challanNo],
                ["BSR Code", item?.bsrCode],
                ["TDS Section", item?.section],
                ["Deductee Name", item?.deducteeName],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-black px-5 py-4"
                >
                  <span className="text-slate-600 dark:text-slate-300">
                    {label}
                  </span>

                  <span className="font-semibold text-slate-900 dark:text-white">
                    {value || "-"}
                  </span>
                </div>
              ))}

            </div>

          </div>

          {/* Calculation Summary */}
          <div>

            <h4 className="mb-4 text-lg font-semibold text-slate-800 dark:text-white">
              Calculation Summary
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-5">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Payment Amount
                </p>

                <p className="mt-2 text-2xl font-bold text-blue-600 dark:text-blue-400">
                  ₹ {item?.paymentAmount?.toLocaleString() || 0}
                </p>
              </div>

              <div className="rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-5">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  TDS Rate
                </p>

                <p className="mt-2 text-2xl font-bold text-amber-600 dark:text-amber-400">
                  {item?.tdsRate || 0}%
                </p>
              </div>

              <div className="rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-5">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  TDS Amount
                </p>

                <p className="mt-2 text-2xl font-bold text-green-600 dark:text-green-400">
                  ₹ {item?.tdsAmount?.toLocaleString() || 0}
                </p>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* ROC  */}

      {module === "roc" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 
bg-white dark:bg-slate-900 p-6">

          <h3 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">
            ROC Filing Preview
          </h3>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Client Name
              </p>
              <p className="font-semibold text-slate-900 dark:text-white">
                {item?.clientName || "-"}
              </p>
            </div>


            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                CIN
              </p>
              <p className="font-semibold text-slate-900 dark:text-white">
                {item?.cin || "-"}
              </p>
            </div>


            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                PAN
              </p>
              <p className="font-semibold text-slate-900 dark:text-white">
                {item?.pan || "-"}
              </p>
            </div>


            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                ROC Form
              </p>
              <p className="font-semibold text-slate-900 dark:text-white">
                {item?.rocForm || "-"}
              </p>
            </div>


            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Financial Year
              </p>
              <p className="font-semibold text-slate-900 dark:text-white">
                {item?.financialYear || "-"}
              </p>
            </div>


            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Company Type
              </p>
              <p className="font-semibold text-slate-900 dark:text-white">
                {item?.companyType || "-"}
              </p>
            </div>


            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Status
              </p>

              <p className="font-semibold text-green-600 dark:text-green-400">
                {item?.status || "-"}
              </p>
            </div>


          </div>


          <hr className="my-6 border-slate-200 dark:border-slate-700" />


          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


            <div className="flex justify-between rounded-xl 
    bg-slate-50 dark:bg-black 
    px-4 py-3">

              <span className="text-slate-600 dark:text-slate-300">
                Authorized Capital
              </span>

              <span className="font-medium text-slate-900 dark:text-white">
                ₹ {item?.authorizedCapital || 0}
              </span>

            </div>


            <div className="flex justify-between rounded-xl 
    bg-slate-50 dark:bg-black 
    px-4 py-3">

              <span className="text-slate-600 dark:text-slate-300">
                Paid-up Capital
              </span>

              <span className="font-medium text-slate-900 dark:text-white">
                ₹ {item?.paidUpCapital || 0}
              </span>

            </div>


            <div className="flex justify-between rounded-xl 
    bg-slate-50 dark:bg-black 
    px-4 py-3">

              <span className="text-slate-600 dark:text-slate-300">
                Directors
              </span>

              <span className="font-medium text-slate-900 dark:text-white">
                {item?.directors || 0}
              </span>

            </div>


            <div className="flex justify-between rounded-xl 
    bg-slate-50 dark:bg-black 
    px-4 py-3">

              <span className="text-slate-600 dark:text-slate-300">
                Filing Fee
              </span>

              <span className="font-medium text-slate-900 dark:text-white">
                ₹ {item?.filingFee || 0}
              </span>

            </div>


            <div className="flex justify-between rounded-xl 
    bg-slate-50 dark:bg-black 
    px-4 py-3">

              <span className="text-slate-600 dark:text-slate-300">
                Additional Fee
              </span>

              <span className="font-medium text-slate-900 dark:text-white">
                ₹ {item?.additionalFee || 0}
              </span>

            </div>


            {/* Total Fee */}
            <div className="flex justify-between rounded-xl 
    bg-blue-50 dark:bg-blue-950/40 
    border border-blue-200 dark:border-blue-800
    px-4 py-3">

              <span className="font-bold text-slate-800 dark:text-white">
                Total Fee
              </span>

              <span className="font-bold text-blue-600 dark:text-blue-400">
                ₹ {item?.totalFee || 0}
              </span>

            </div>


          </div>


        </div>
      )}
    </>
  )
}

export default PreviewStep