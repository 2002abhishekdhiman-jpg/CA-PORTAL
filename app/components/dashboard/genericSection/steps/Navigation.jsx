const Navigation = ({
  step,
  setStep,
  item,
  module,
  handleFileReturn,
  onClose,
}) => {

  // Validation bhi yahi rahegi

  return (
    <div className="flex justify-between pt-6">
      <button
        disabled={step === 1}
        onClick={() => {
          if (step > 1) {
            setStep((prev) => prev - 1);
          }
        }}
        className="rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700 px-6 py-3 font-medium text-slate-700 dark:text-white transition-colors duration-200 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:focus:ring-offset-slate-800"
      >
        Previous
      </button>

      <button
        onClick={() => {
          // ================= GST =================
          if (module === "gst") {

            if (step === 1) {
              if (!item?.financialYear) {
                alert("Please select Financial Year");
                return;
              }

              if (!item?.returnPeriod) {
                alert("Please select Return Period");
                return;
              }

              if (!item?.returnType) {
                alert("Please select Return Type");
                return;
              }
            }

            if (step === 4) {
              if (
                item?.taxableValue === "" ||
                item?.taxableValue === null ||
                item?.taxableValue === undefined
              ) {
                alert("Please enter Taxable Value");
                return;
              }

              if (!item?.cgst && !item?.sgst && !item?.igst) {
                alert("Please calculate GST first.");
                return;
              }
            }
          }

          // ================= Income Tax =================
          if (module === "incomeTax") {

            if (step === 1) {
              if (!item?.financialYear) {
                alert("Please select Financial Year");
                return;
              }

              if (!item?.assessmentYear) {
                alert("Please select Assessment Year");
                return;
              }

              if (!item?.itrType) {
                alert("Please select ITR Type");
                return;
              }
            }

            if (step === 3) {
              if (!item?.grossIncome) {
                alert("Please enter Gross Income");
                return;
              }
            }

            if (step === 4) {
              if (
                item?.calculated !== true
              ) {
                alert("Please calculate Income Tax first.");
                return;
              }
            }
          }

          // ================= TDS =================
          if (module === "tds") {

            // Step 1
            if (step === 1) {
              if (!item?.financialYear) {
                alert("Please select Financial Year");
                return;
              }

              if (!item?.quarter) {
                alert("Please select Quarter");
                return;
              }

              if (!item?.returnType) {
                alert("Please select Return Type");
                return;
              }
            }

            // Step 2
            if (step === 2) {
              if (!item?.deductorName) {
                alert("Please enter Deductor Name");
                return;
              }
            }

            // Step 3
            if (step === 3) {
              if (!item?.challanNo) {
                alert("Please enter Challan Number");
                return;
              }

              if (!item?.bsrCode) {
                alert("Please enter BSR Code");
                return;
              }

              if (!item?.paymentAmount) {
                alert("Please enter Payment Amount");
                return;
              }
            }

            // Step 4
            if (step === 4) {
              if (!item?.tdsAmount) {
                alert("Please calculate TDS first.");
                return;
              }
            }
          }

          // ================= Finish =================
          if (step === 6) {
            handleFileReturn();
            onClose();
            return;
          }

          // ================= Next =================
          if (step < 6) {
            setStep((prev) => prev + 1);
          }
        }}
        className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition-colors duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800"
      >
        {step === 6 ? "Finish" : "Next"}
      </button>
    </div>
  );
};

export default Navigation;