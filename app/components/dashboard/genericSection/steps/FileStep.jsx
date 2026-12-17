import React from 'react'

const FileStep = ({ module, handleGenerateJSON, handleFileReturn }) => {
  return (
    <div className="rounded-2xl border border-green-200 dark:border-green-700 bg-white dark:bg-black p-8 shadow-lg">
      <h2 className="text-center text-2xl font-bold text-black dark:text-white">
        Ready To File{" "}
        {module === "gst"
          ? "GST Return"
          : module === "incomeTax"
            ? "Income Tax Return"
            : module === "tds"
              ? "TDS Return"
              : "ROC Filing"}
      </h2>
      <p className="mt-2 text-center text-slate-600 dark:text-slate-400">
        Everything looks good. Your{" "}
        {module === "gst"
          ? "GST Return"
          : module === "incomeTax"
            ? "Income Tax Return"
            : module === "tds"
              ? "TDS Return"
              : "ROC Filing"}{" "}
        is ready for filing.
      </p>

      <div className="mt-8 flex justify-center gap-5">

        <button
          onClick={handleGenerateJSON}
          className="rounded-xl bg-slate-700 px-6 py-3 font-medium text-white hover:bg-slate-800"
        >
          Download JSON
        </button>

        <button
          onClick={handleFileReturn}
          className="rounded-xl bg-green-600 px-6 py-3 font-medium text-white hover:bg-green-700"
        >
          File{" "}
          {module === "gst"
            ? "GST"
            : module === "incomeTax"
              ? "Income Tax"
              : module === "tds"
                ? "TDS"
                : "ROC"}{" "}
          Return
        </button>

      </div>
    </div>
  )
}

export default FileStep