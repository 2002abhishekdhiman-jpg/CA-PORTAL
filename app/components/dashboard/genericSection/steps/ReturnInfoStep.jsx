const ReturnInfoStep = ({
  item,
  setItem,
  module,
}) => {
  return (
    <>
      {module === "gst" && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* Financial Year */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">
              Financial Year
            </label>

            <select
              value={item?.financialYear || ""}
              onChange={(e) =>
                setItem((prev) => ({
                  ...prev,
                  financialYear: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black px-4 py-3 text-black dark:text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
            >
              <option className="bg-white dark:bg-black" value="">
                Select Financial Year
              </option>
              <option className="bg-white dark:bg-black" value="2025-26">
                2025-26
              </option>
              <option className="bg-white dark:bg-black" value="2026-27">
                2026-27
              </option>
            </select>
          </div>

          {/* Return Period */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">
              Return Period
            </label>

            <input
              type="month"
              value={item?.returnPeriod || ""}
              onChange={(e) =>
                setItem((prev) => ({
                  ...prev,
                  returnPeriod: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black px-4 py-3 text-black dark:text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
            />
          </div>

          {/* Return Type */}
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">
              Return Type
            </label>

            <select
              value={item?.returnType || ""}
              onChange={(e) =>
                setItem((prev) => ({
                  ...prev,
                  returnType: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black px-4 py-3 text-black dark:text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors"
            >
              <option className="bg-white dark:bg-black" value="">
                Select Return Type
              </option>
              <option className="bg-white dark:bg-black" value="GSTR-1">
                GSTR-1
              </option>
              <option className="bg-white dark:bg-black" value="GSTR-3B">
                GSTR-3B
              </option>
              <option className="bg-white dark:bg-black" value="GSTR-9">
                GSTR-9
              </option>
            </select>
          </div>

        </div>
      )}

      {module === "incomeTax" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Assessment Year */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Assessment Year
            </label>

            <select
              value={item?.assessmentYear || ""}
              onChange={(e) =>
                setItem(prev => ({
                  ...prev,
                  assessmentYear: e.target.value
                }))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black px-4 py-3"
            >
              <option value="">Select AY</option>
              <option value="2026-27">2026-27</option>
              <option value="2027-28">2027-28</option>
            </select>
          </div>

          {/* Financial Year */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Financial Year
            </label>

            <select
              value={item?.financialYear || ""}
              onChange={(e) =>
                setItem(prev => ({
                  ...prev,
                  financialYear: e.target.value
                }))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black px-4 py-3"
            >
              <option value="">
                Select Financial Year
              </option>

              <option value="2024-25">
                2024-25
              </option>

              <option value="2025-26">
                2025-26
              </option>

              <option value="2026-27">
                2026-27
              </option>

            </select>
          </div>

          {/* ITR Type */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              ITR Type
            </label>

            <select
              value={item?.itrType || ""}
              onChange={(e) =>
                setItem(prev => ({
                  ...prev,
                  itrType: e.target.value
                }))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black px-4 py-3"
            >
              <option value="">Select ITR</option>
              <option value="ITR-1">ITR-1</option>
              <option value="ITR-2">ITR-2</option>
              <option value="ITR-3">ITR-3</option>
              <option value="ITR-4">ITR-4</option>
            </select>
          </div>

          {/* Due Date */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Due Date
            </label>

            <input
              type="date"
              value={item?.dueDate || ""}
              onChange={(e) =>
                setItem(prev => ({
                  ...prev,
                  dueDate: e.target.value
                }))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black px-4 py-3"
            />
          </div>

        </div>
      )}

      {module === "tds" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm p-6 transition-all duration-300">

          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Deductor Information
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Enter deductor contact details
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Deductor Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Deductor Name
              </label>

              <input
                type="text"
                value={item?.deductorName || ""}
                onChange={(e) =>
                  setItem((prev) => ({
                    ...prev,
                    deductorName: e.target.value,
                  }))
                }
                placeholder="Enter Deductor Name"
                className="
          w-full
          rounded-xl
          border border-slate-300 dark:border-slate-600
          bg-white dark:bg-black
          text-slate-900 dark:text-white
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          px-4 py-3
          transition-all duration-300
          focus:outline-none
          focus:ring-4 focus:ring-blue-500/20
          focus:border-blue-500
        "
              />
            </div>

            {/* TAN */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                TAN
              </label>

              <input
                type="text"
                value={item?.tan || ""}
                readOnly
                className="
          w-full
          rounded-xl
          border border-slate-300 dark:border-slate-600
          bg-slate-100 dark:bg-black
          text-slate-700 dark:text-slate-300
          px-4 py-3
          cursor-not-allowed
          opacity-90
        "
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Email Address
              </label>

              <input
                type="email"
                value={item?.email || ""}
                onChange={(e) =>
                  setItem((prev) => ({
                    ...prev,
                    email: e.target.value,
                  }))
                }
                placeholder="example@gmail.com"
                className="
          w-full
          rounded-xl
          border border-slate-300 dark:border-slate-600
          bg-white dark:bg-black
          text-slate-900 dark:text-white
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          px-4 py-3
          transition-all duration-300
          focus:outline-none
          focus:ring-4 focus:ring-blue-500/20
          focus:border-blue-500
        "
              />
            </div>

            {/* Mobile */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Mobile Number
              </label>

              <input
                type="tel"
                value={item?.mobile || ""}
                onChange={(e) =>
                  setItem((prev) => ({
                    ...prev,
                    mobile: e.target.value,
                  }))
                }
                placeholder="+91 9876543210"
                className="
          w-full
          rounded-xl
          border border-slate-300 dark:border-slate-600
          bg-white dark:bg-black
          text-slate-900 dark:text-white
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          px-4 py-3
          transition-all duration-300
          focus:outline-none
          focus:ring-4 focus:ring-blue-500/20
          focus:border-blue-500
        "
              />
            </div>

          </div>

        </div>
      )}
      {module === "roc" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Company Type */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Company Type
            </label>

            <select
              value={item?.companyType || ""}
              onChange={(e) =>
                setItem(prev => ({
                  ...prev,
                  companyType: e.target.value
                }))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 
      bg-white dark:bg-slate-900 text-slate-900 dark:text-white 
      px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Company Type</option>
              <option value="Private Limited">Private Limited</option>
              <option value="Public Limited">Public Limited</option>
              <option value="LLP">LLP</option>
              <option value="OPC">OPC</option>
            </select>
          </div>


          {/* CIN */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
              CIN
            </label>

            <input
              type="text"
              value={item?.cin || ""}
              onChange={(e) =>
                setItem(prev => ({
                  ...prev,
                  cin: e.target.value
                }))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 
      bg-white dark:bg-slate-900 text-slate-900 dark:text-white 
      px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>


          {/* Financial Year */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Financial Year
            </label>

            <input
              type="text"
              value={item?.financialYear || ""}
              onChange={(e) =>
                setItem(prev => ({
                  ...prev,
                  financialYear: e.target.value
                }))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 
      bg-white dark:bg-slate-900 text-slate-900 dark:text-white 
      px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>


          {/* ROC Form */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Form Type
            </label>

            <select
              value={item?.formType || ""}
              onChange={(e) =>
                setItem(prev => ({
                  ...prev,
                  formType: e.target.value
                }))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-600 
      bg-white dark:bg-slate-900 text-slate-900 dark:text-white 
      px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="AOC-4">AOC-4</option>
              <option value="MGT-7">MGT-7</option>
              <option value="ADT-1">ADT-1</option>
              <option value="DIR-3 KYC">DIR-3 KYC</option>
              <option value="PAS-3">PAS-3</option>
            </select>
          </div>

        </div>
      )}
    </>
  );
};

export default ReturnInfoStep;