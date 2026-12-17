"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownCircle, ArrowUpCircle, Wallet } from "lucide-react";
import { TableHeader } from "@/app/components/dashboard/TableHeader";
import { Modal } from "@/app/components/dashboard/Modal";
import { useCAData } from "@/app/hooks/useCAData";
import { ActionMenu } from "@/app/components/dashboard/ActionMenu";

const CATEGORY_OPTIONS = {
  Income: ["Professional Fees", "Consulting", "Audit Fees", "Other Income"],
  Expense: ["Office Rent", "Salaries", "Software Subscription", "Travel", "Other Expense"],
};

export const UniversalActionMenu = () => {
  const { transactions, addTransaction, deleteTransaction } = useCAData();
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    type: "Income",
    category: CATEGORY_OPTIONS.Income[0],
    description: "",
    amount: "",
    date: new Date().toISOString().slice(0, 10),
  });

  const stats = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "Income")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);
    const expense = transactions
      .filter((t) => t.type === "Expense")
      .reduce((sum, t) => sum + Number(t.amount || 0), 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const filtered = useMemo(() => {
    if (!searchTerm) return transactions;
    const q = searchTerm.toLowerCase();
    return transactions.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [transactions, searchTerm]);

  const resetForm = () =>
    setFormData({
      type: "Income",
      category: CATEGORY_OPTIONS.Income[0],
      description: "",
      amount: "",
      date: new Date().toISOString().slice(0, 10),
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    addTransaction(formData);
    resetForm();
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (confirm("Delete this transaction?")) deleteTransaction(id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl p-6 shadow-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/80 font-medium">Total Income</p>
              <p className="text-3xl font-bold mt-2">
                ₹{stats.income.toLocaleString("en-IN")}
              </p>
            </div>
            <ArrowUpCircle size={40} className="text-white/80" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 shadow-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/80 font-medium">Total Expense</p>
              <p className="text-3xl font-bold mt-2">
                ₹{stats.expense.toLocaleString("en-IN")}
              </p>
            </div>
            <ArrowDownCircle size={40} className="text-white/80" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-6 shadow-lg text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/80 font-medium">Net Balance</p>
              <p className="text-3xl font-bold mt-2">
                ₹{stats.balance.toLocaleString("en-IN")}
              </p>
            </div>
            <Wallet size={40} className="text-white/80" />
          </div>
        </div>
      </div>

      <TableHeader
        title="Transactions"
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        actionButton={{
          label: "+ Add Transaction",
          onClick: () => {
            resetForm();
            setIsModalOpen(true);
          },
        }}
      />

      {/* Transactions Table */}
      <div className="bg-white dark:bg-black rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700">
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((t) => (
                  <tr
                    key={t.id}
                    className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition"
                  >
                    <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-300">{t.date}</td>
                    <td className="px-6 py-4 text-sm text-black dark:text-white font-medium">{t.description}</td>
                    <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-300">{t.category}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${t.type === "Income"
                            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                            : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                          }`}
                      >
                        {t.type}
                      </span>
                    </td>
                    <td
                      className={`px-6 py-4 text-sm font-semibold ${t.type === "Income" ? "text-green-600" : "text-red-600"
                        }`}
                    >
                      {t.type === "Income" ? "+" : "-"}₹
                      {Number(t.amount || 0).toLocaleString("en-IN")}
                    </td>

                    {/* Integrated Universal Action Menu (Three Dot Menu) */}
                    <td className="px-6 py-4">
                      <td className="px-6 py-4">
                        <ActionMenu
                          item={t}
                          config={{
                            title: `Transaction Receipt - ${t.category}`,
                            filename: `Receipt-${t.id || t.date}.pdf`,
                            fields: [
                              { label: "Date", key: "date" },
                              { label: "Description", key: "description", isLongText: true },
                              { label: "Category", key: "category" },
                              { label: "Type", key: "type" },
                              { label: "Amount (INR)", key: "amount" }
                            ]
                          }}
                          onPreview={(item) => {
                            alert(
                              `Quick Preview:\n\n📅 Date: ${item.date}\n📝 Desc: ${item.description}\n🏷️ Category: ${item.category}\n💰 Amount: ₹${item.amount}`
                            );
                          }}
                          onDelete={(item) => handleDelete(item.id)}
                        />
                      </td>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <p className="text-slate-600 dark:text-slate-400">No transactions yet</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Transaction Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        title="Add Transaction"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Type *</label>
            <div className="flex gap-3">
              {["Income", "Expense"].map((type) => (
                <button
                  type="button"
                  key={type}
                  onClick={() =>
                    setFormData({
                      ...formData,
                      type,
                      category: CATEGORY_OPTIONS[type][0],
                    })
                  }
                  className={`flex-1 px-4 py-2.5 rounded-xl font-semibold transition ${formData.type === type
                      ? type === "Income"
                        ? "bg-green-600 text-white"
                        : "bg-red-600 text-white"
                      : "bg-slate-100 dark:bg-black text-slate-700 dark:text-slate-300"
                    }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Description *</label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-black border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black dark:text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-black border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black dark:text-white"
            >
              {CATEGORY_OPTIONS[formData.type].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Amount (₹) *</label>
              <input
                type="number"
                min="0"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-black border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Date *</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-black border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black dark:text-white"
                required
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                resetForm();
              }}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition font-semibold"
            >
              Add
            </button>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
};