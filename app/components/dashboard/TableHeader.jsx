import React from "react";
import { Search } from "lucide-react";

export const TableHeader = ({
  title,
  searchValue,
  onSearchChange,
  onSortChange,
  onFilterChange,
  sortOptions,
  filterOptions,
  actionButtons,
  customFilters,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold text-black dark:text-white">
          {title}
        </h2>
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {actionButtons?.map((button, index) => (
            <button
              key={index}
              onClick={button.onClick}
              className={
                button.variant === "secondary"
                  ? "bg-white border border-slate-300 text-slate-700 w-full sm:w-auto px-4 py-2 rounded-xl hover:bg-slate-100 transition font-semibold"
                  : "bg-blue-600 text-white w-full sm:w-auto px-4 py-2 rounded-xl hover:bg-blue-700 transition font-semibold shadow-md"
              }
            >
              {button.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {sortOptions && (
          <select
            onChange={(e) => onSortChange?.(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        )}

        {filterOptions && (
          <select
            onChange={(e) => onFilterChange?.(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {filterOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
};