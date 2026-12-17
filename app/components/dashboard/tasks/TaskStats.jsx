import React from "react";

export const TaskStats = ({ tasks }) => {

  const today = new Date();

  const stats = {
    total: tasks.length,

    pending: tasks.filter(
      t => t.status === "Not Started"
    ).length,

    progress: tasks.filter(
      t => t.status === "In Progress"
    ).length,

    completed: tasks.filter(
      t => t.status === "Completed"
    ).length,

    overdue: tasks.filter(t => {

      if (!t.dueDate) return false;

      return (
        new Date(t.dueDate) < today &&
        t.status !== "Completed"
      );

    }).length,
  };


  const cards = [
    {
      label: "Total Tasks",
      value: stats.total
    },

    {
      label: "Pending",
      value: stats.pending
    },

    {
      label: "In Progress",
      value: stats.progress
    },

    {
      label: "Overdue",
      value: stats.overdue
    },

    {
      label: "Completed",
      value: stats.completed
    },
  ];


  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
      {cards.map((card) => (
        <div
          key={card.label}
          className="
        group
        transform-gpu
        bg-white dark:bg-black
        border border-slate-200 dark:border-slate-700
        rounded-2xl
        p-5
        shadow-md
        cursor-pointer
        transition-all
        duration-500
        ease-out
        hover:scale-[1.03]
        hover:-translate-y-1
        hover:shadow-2xl
        hover:border-blue-500
        dark:hover:border-blue-400
        will-change-transform
      "
        >
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 transition-colors duration-500 group-hover:text-blue-600 dark:group-hover:text-blue-400">
            {card.label}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white transition-colors duration-500">
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
};