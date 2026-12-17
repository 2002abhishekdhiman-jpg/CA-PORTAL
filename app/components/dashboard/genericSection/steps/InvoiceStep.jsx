import React from 'react'

const InvoiceStep = ({
  item,
  setItem,
  module,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black p-6 shadow-lg">
      <h3 className="mb-6 text-xl font-semibold text-black dark:text-white">
        {module === "gst" ? "Invoice Summary" : "Income Details"}
      </h3>
      {module === "gst" && (
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

          {/* Taxable Value */}
          <div className="rounded-xl bg-slate-100 dark:bg-black p-5">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Taxable Value
            </p>

            <input
              type="number"
              value={item?.taxableValue || ""}
              onChange={(e) =>
                setItem((prev) => ({
                  ...prev,
                  taxableValue: Number(e.target.value),
                }))
              }
              className="mt-3 w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black px-4 py-3 text-black dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
            />
          </div>

          {/* CGST */}
          <div className="rounded-xl bg-green-100 dark:bg-green-900/20 p-5">
            <p className="text-sm font-medium text-green-700 dark:text-green-300">
              CGST
            </p>

            <h2 className="mt-2 text-2xl font-bold text-green-800 dark:text-green-200">
              ₹ {item?.cgst || 0}
            </h2>
          </div>

          {/* SGST */}
          <div className="rounded-xl bg-blue-100 dark:bg-blue-900/20 p-5">
            <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
              SGST
            </p>

            <h2 className="mt-2 text-2xl font-bold text-blue-800 dark:text-blue-200">
              ₹ {item?.sgst || 0}
            </h2>
          </div>

          {/* IGST */}
          <div className="rounded-xl bg-purple-100 dark:bg-purple-900/20 p-5">
            <p className="text-sm font-medium text-purple-700 dark:text-purple-300">
              IGST
            </p>

            <h2 className="mt-2 text-2xl font-bold text-purple-800 dark:text-purple-200">
              ₹ {item?.igst || 0}
            </h2>
          </div>

        </div>
      )}

      {module === "incomeTax" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 font-medium">
              Gross Income
            </label>

            <input
              type="number"
              value={item?.grossIncome || ""}
              onChange={(e) =>
                setItem((prev) => ({
                  ...prev,
                  grossIncome: Number(e.target.value),
                }))
              }
              className="w-full rounded-xl border px-4 py-3 bg-white dark:bg-black"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Other Income
            </label>

            <input
              type="number"
              value={item?.otherIncome || ""}
              onChange={(e) =>
                setItem((prev) => ({
                  ...prev,
                  otherIncome: Number(e.target.value),
                }))
              }
              className="w-full rounded-xl border px-4 py-3 bg-white dark:bg-black"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Deductions
            </label>

            <input
              type="number"
              value={item?.deductions || ""}
              onChange={(e) =>
                setItem((prev) => ({
                  ...prev,
                  deductions: Number(e.target.value),
                }))
              }
              className="w-full rounded-xl border px-4 py-3 bg-white dark:bg-black"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              TDS Paid
            </label>

            <input
              type="number"
              value={item?.tdsPaid || ""}
              onChange={(e) =>
                setItem((prev) => ({
                  ...prev,
                  tdsPaid: Number(e.target.value),
                }))
              }
              className="w-full rounded-xl border px-4 py-3 bg-white dark:bg-black"
            />
          </div>

        </div>
      )}

      {module === "tds" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-6 transition-all duration-300">

          <div className="mb-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Challan & Deductee Details
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Enter challan information and deductee details.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Challan Number */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Challan Number
              </label>

              <input
                type="text"
                value={item?.challanNo || ""}
                onChange={(e) =>
                  setItem((prev) => ({
                    ...prev,
                    challanNo: e.target.value,
                  }))
                }
                placeholder="Enter Challan Number"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            {/* BSR Code */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                BSR Code
              </label>

              <input
                type="text"
                value={item?.bsrCode || ""}
                onChange={(e) =>
                  setItem((prev) => ({
                    ...prev,
                    bsrCode: e.target.value,
                  }))
                }
                placeholder="Enter BSR Code"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            {/* Challan Date */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Challan Date
              </label>

              <input
                type="date"
                value={item?.challanDate || ""}
                onChange={(e) =>
                  setItem((prev) => ({
                    ...prev,
                    challanDate: e.target.value,
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            {/* TDS Section */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                TDS Section
              </label>

              <select
                value={item?.section || ""}
                onChange={(e) =>
                  setItem((prev) => ({
                    ...prev,
                    section: e.target.value,
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option value="">Select Section</option>
                <option value="194C">194C</option>
                <option value="194H">194H</option>
                <option value="194J">194J</option>
                <option value="194IA">194IA</option>
                <option value="192">192 (Salary)</option>
              </select>
            </div>

            {/* Deductee Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Deductee Name
              </label>

              <input
                type="text"
                value={item?.deducteeName || ""}
                onChange={(e) =>
                  setItem((prev) => ({
                    ...prev,
                    deducteeName: e.target.value,
                  }))
                }
                placeholder="Enter Deductee Name"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            {/* Deductee PAN */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Deductee PAN
              </label>

              <input
                type="text"
                value={item?.deducteePAN || ""}
                onChange={(e) =>
                  setItem((prev) => ({
                    ...prev,
                    deducteePAN: e.target.value,
                  }))
                }
                placeholder="ABCDE1234F"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            {/* Payment Amount */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Payment Amount
              </label>

              <input
                type="number"
                value={item?.paymentAmount || ""}
                onChange={(e) =>
                  setItem({
                    ...item,
                    paymentAmount: Number(e.target.value),
                  })
                }
                placeholder="Enter Payment Amount"
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              />
            </div>

            {/* TDS Rate */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                TDS Rate
              </label>

              <select
                value={item?.tdsRate ?? ""}
                onChange={(e) =>
                  setItem((prev) => ({
                    ...prev,
                    tdsRate: Number(e.target.value),
                  }))
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white px-4 py-3 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500"
              >
                <option value="">Select TDS Rate</option>
                <option value={1}>1%</option>
                <option value={2}>2%</option>
                <option value={5}>5%</option>
                <option value={10}>10%</option>
                <option value={20}>20%</option>
              </select>
            </div>

          </div>

        </div>
      )}

      {module === "roc" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Authorized Capital */}
          <div>
            <label className="block mb-2 font-medium text-slate-700 dark:text-slate-200">
              Authorized Capital
            </label>

            <input
              type="number"
              value={item?.authorizedCapital || ""}
              onChange={(e) =>
                setItem({
                  ...item,
                  authorizedCapital: Number(e.target.value),
                })
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 
      bg-white dark:bg-slate-900 text-slate-900 dark:text-white 
      px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Authorized Capital"
            />
          </div>


          {/* Paid Up Capital */}
          <div>
            <label className="block mb-2 font-medium text-slate-700 dark:text-slate-200">
              Paid Up Capital
            </label>

            <input
              type="number"
              value={item?.paidUpCapital || ""}
              onChange={(e) =>
                setItem({
                  ...item,
                  paidUpCapital: Number(e.target.value),
                })
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 
      bg-white dark:bg-slate-900 text-slate-900 dark:text-white 
      px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Paid Up Capital"
            />
          </div>


          {/* Number of Directors */}
          <div>
            <label className="block mb-2 font-medium text-slate-700 dark:text-slate-200">
              Number of Directors
            </label>

            <input
              type="number"
              value={item?.directors || ""}
              onChange={(e) =>
                setItem({
                  ...item,
                  directors: Number(e.target.value),
                })
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 
      bg-white dark:bg-slate-900 text-slate-900 dark:text-white 
      px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter Directors Count"
            />
          </div>


          {/* AGM Date */}
          <div>
            <label className="block mb-2 font-medium text-slate-700 dark:text-slate-200">
              AGM Date
            </label>

            <input
              type="date"
              value={item?.agmDate || ""}
              onChange={(e) =>
                setItem({
                  ...item,
                  agmDate: e.target.value,
                })
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 
      bg-white dark:bg-slate-900 text-slate-900 dark:text-white 
      px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>


          {/* Registered Office */}
          <div className="md:col-span-2">
            <label className="block mb-2 font-medium text-slate-700 dark:text-slate-200">
              Registered Office Address
            </label>

            <textarea
              value={item?.registeredOffice || ""}
              onChange={(e) =>
                setItem({
                  ...item,
                  registeredOffice: e.target.value,
                })
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 
      bg-white dark:bg-slate-900 text-slate-900 dark:text-white 
      px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px]"
              placeholder="Enter Registered Office Address"
            />
          </div>

        </div>
      )}
    </div>
  )
}

export default InvoiceStep