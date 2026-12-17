import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

const colorClasses = {
  blue: "from-blue-500 to-cyan-500",
  green: "from-green-500 to-emerald-500",
  orange: "from-orange-500 to-amber-500",
  red: "from-red-500 to-rose-500",
  purple: "from-purple-500 to-pink-500",
  cyan: "from-cyan-500 to-blue-500",
};

const iconBgClasses = {
  blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
  green: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
  orange: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
  red: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
  purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
  cyan: "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400",
};

export const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendLabel,
  color = "blue",
  onClick,
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700 cursor-pointer transition-all"
      onClick={onClick}
    >
      <div className="flex items-startcols-4 justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
            {title}
          </p>
          <p className="text-3xl font-bold text-black dark:text-white">
            {value}
          </p>
          {trend !== undefined && (
            <div className="flex items-center gap-1 text-sm">
              {trend > 0 ? (
                <TrendingUp size={16} className="text-green-600" />
              ) : (
                <TrendingDown size={16} className="text-red-600" />
              )}
              <span
                className={
                  trend > 0
                    ? "text-green-600 font-semibold"
                    : "text-red-600 font-semibold"
                }
              >
                {Math.abs(trend)}%
              </span>
              <span className="font-bold text-slate-900 dark:text-white">
                {trendLabel}
              </span>
            </div>
          )}
        </div>
        <div className={`${iconBgClasses[color]} p-5 rounded-xl`}>
          <Icon size={24} />
        </div>
      </div>
    </motion.div>
  );
};