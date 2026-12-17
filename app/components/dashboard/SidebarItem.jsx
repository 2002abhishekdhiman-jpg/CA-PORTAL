import React from "react";
import { Lock } from "lucide-react";
export const SidebarItem = ({
  icon: Icon,
  label,
  isActive,
  onClick,
  badge,
  locked
}) => {
  
  return (
    <button
      onClick={onClick}
      className="group relative w-full overflow-hidden rounded-xl active:scale-[0.98] transition-transform duration-200"
    >
      {/* Animated Background */}
      <span
        className={`absolute inset-0 rounded-xl origin-left transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
      ${isActive
            ? "scale-x-100 bg-blue-600"
            : "scale-x-0 bg-slate-100 dark:bg-slate-700 group-hover:scale-x-100"
          }`}
      />

      {/* Content */}
      <div
        className={`relative z-10 flex items-center justify-between px-4 py-3 rounded-xl
      transition-colors duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
      ${isActive
            ? "text-white shadow-lg"
            : "text-slate-700 dark:text-slate-300"
          }`}
      >
        {/* Left */}
        <div className="flex items-center gap-3">
          <Icon
            size={20}
            className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? "text-white" : ""
              } group-hover:translate-x-2`}
          />

          <span
            className={`font-semibold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? "text-white" : ""
              } group-hover:translate-x-2`}
          >
            {label}
          </span>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {locked && (
            <Lock
              size={16}
              className="text-yellow-500 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2"
            />
          )}

          {badge > 0 && (
            <span className="rounded-full bg-red-500 px-2.5 py-0.5 text-xs font-bold text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
              {badge}
            </span>
          )}
        </div>
      </div>
    </button>
  );
};