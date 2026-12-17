import React from "react";
import {
  FileText,
  Clock3,
  CheckCircle2,
  HardDrive,
} from "lucide-react";

const StatCard = ({ title, value, icon }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors duration-300 dark:border-slate-700 dark:bg-black">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-slate-100">
            {value}
          </h3>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-colors duration-300 dark:bg-blue-900/30 dark:text-blue-400">
          {icon}
        </div>
      </div>
    </div>
  );
};

export const DocumentStats = ({ documents }) => {
  const total = documents.length;

  const pending = documents.filter(
    (d) => d.status === "Pending"
  ).length;

  const verified = documents.filter(
    (d) => d.status === "Verified"
  ).length;

  const storage = documents.reduce(
    (sum, doc) => sum + (doc.size || 0),
    0
  );

  const storageText =
    storage < 1024 * 1024
      ? `${(storage / 1024).toFixed(1)} KB`
      : `${(storage / (1024 * 1024)).toFixed(1)} MB`;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      <StatCard
        title="Total Documents"
        value={total}
        icon={<FileText size={22} />}
      />

      <StatCard
        title="Pending"
        value={pending}
        icon={<Clock3 size={22} />}
      />

      <StatCard
        title="Verified"
        value={verified}
        icon={<CheckCircle2 size={22} />}
      />

      <StatCard
        title="Storage Used"
        value={storageText}
        icon={<HardDrive size={22} />}
      />
    </div>
  );
};