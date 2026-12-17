import React from "react";
import {
  Building2,
  Calendar,
  User,
  Flag,
  FolderOpen,
  ClipboardList,
  Activity,
} from "lucide-react";

export const TaskPreview = ({ task }) => {
  if (!task) return null;

  return (
    <div className="mx-auto w-full max-w-5xl rounded-2xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">

      {/* ================= HEADER ================= */}

      <div className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white px-10 py-8">

        <div className="flex justify-between items-start">

          <div>
            <h1 className="text-3xl font-bold">
              CyberShoora
            </h1>

            <p className="text-blue-100 mt-1">
              CA Management System
            </p>
          </div>

          <div className="text-right">
            <h2 className="text-2xl font-bold">
              Task Preview
            </h2>

            <p className="text-blue-100">
              Internal Document
            </p>
          </div>

        </div>
      </div>

      {/* ================= BODY ================= */}

      <div className="p-10 space-y-8">

        {/* Task Name */}

        <div className="border-b border-slate-200 dark:border-slate-700 pb-6">

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            {task.title}
          </h2>

          <p className="text-slate-500 dark:text-slate-400 mt-2">
            {task.clientName}
          </p>

        </div>

        {/* Basic Info */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

          <Info
            icon={<ClipboardList size={18} />}
            label="Status"
            value={task.status}
          />

          <Info
            icon={<Flag size={18} />}
            label="Priority"
            value={task.priority}
          />

          <Info
            icon={<User size={18} />}
            label="Assigned To"
            value={task.assignedTo}
          />

          <Info
            icon={<FolderOpen size={18} />}
            label="Category"
            value={task.category}
          />

          <Info
            icon={<Calendar size={18} />}
            label="Due Date"
            value={task.dueDate}
          />

          <Info
            icon={<Building2 size={18} />}
            label="Client"
            value={task.clientName}
          />

        </div>

        {/* Description */}

        <div>

          <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
            Description
          </h3>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-black p-6">

            <p className="text-slate-700 dark:text-slate-300 whitespace-pre-line leading-7">
              {task.description || "No description available."}
            </p>

          </div>

        </div>

        {/* Activity */}

        <div>

          <h3 className="flex items-center gap-2 text-xl font-semibold text-slate-900 dark:text-white mb-6">

            <Activity size={22} />

            Activity Timeline

          </h3>

          <div className="space-y-6">

            {task.activity?.length ? (
              task.activity.map((item, index) => (

                <div
                  key={index}
                  className="relative pl-8 border-l-2 border-blue-500"
                >

                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-600"></div>

                  <div className="rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-slate-700 p-5">

                    <p className="font-semibold text-slate-900 dark:text-white">
                      {item.action}
                    </p>

                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                      {new Date(item.date).toLocaleString()}
                    </p>

                  </div>

                </div>

              ))
            ) : (
              <div className="rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-slate-700 p-6 text-center text-slate-500 dark:text-slate-400">
                No Activity Found
              </div>
            )}

          </div>

        </div>

      </div>

      {/* ================= FOOTER ================= */}

      <div className="border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-black px-10 py-6 flex justify-between items-center">

        <div>

          <h4 className="font-bold text-slate-900 dark:text-white">
            CyberShoora
          </h4>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            CA Management System
          </p>

        </div>

        <div className="text-right">

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Generated On
          </p>

          <p className="font-semibold text-slate-900 dark:text-white">
            {new Date().toLocaleDateString()}
          </p>

        </div>

      </div>

    </div>
  );
};

const Info = ({ icon, label, value }) => (
  <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-black p-5">

    <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-3">
      {icon}
      <span className="text-sm font-semibold uppercase">
        {label}
      </span>
    </div>

    <p className="text-lg font-bold text-slate-900 dark:text-white">
      {value || "-"}
    </p>

  </div>
);