"use client";

import { User, Settings, CreditCard, LogOut } from "lucide-react";

export default function ProfileDropdown({
  user,
  isPremium,
  onSettings,
  onSubscription,
  onLogout,
}) {
  return (
    <div className="absolute right-0 top-14 w-80 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black shadow-2xl z-50 overflow-hidden text-slate-900 dark:text-slate-100">
      {/* Header */}
      <div className="p-5 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {user?.photo ? (
              <img
                src={user?.image}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-700"
                alt="profile"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                {(user?.name || "U").charAt(0)}
              </div>
            )}
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                {user?.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[140px]">
                {user?.email}
              </p>
              <span
                className={`inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold ${isPremium
                  ? "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                  }`}
              >
                {isPremium ? "⭐ Premium User" : "Free User"}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onSettings}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <Settings size={20} />
          </button>
        </div>
      </div>

      {/* Menu */}
      <div className="p-2 space-y-1">
        <button
          type="button"
          onClick={onSettings}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/70 transition-colors font-medium text-sm"
        >
          <User size={18} className="text-slate-500 dark:text-slate-400" />
          My Profile
        </button>
        <button
          type="button"
          onClick={onSubscription}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/70 transition-colors font-medium text-sm"
        >
          <CreditCard size={18} className="text-slate-500 dark:text-slate-400" />
          Buy Subscription
        </button>
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors font-medium text-sm"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}