import React from "react";

const STATUS_STYLES = {
  Pending:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",

  Verified:
    "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",

  Rejected:
    "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",

  "Need Correction":
    "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
};

export const StatusBadge = ({ status }) => {
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${
        STATUS_STYLES[status] ||
        "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
      }`}
    >
      {status}
    </span>
  );
};