"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  IndianRupee,
  FileCheck2,
  ListTodo,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

// Services
import { getClients } from "@/app/api/services/clientService";
import { getTransactions } from "@/app/api/services/accountingService";
import { getInvoices } from "@/app/api/services/invoiceService";
import { getGSTReturns } from "@/app/api/services/gstReturnService";
import { getITRReturns } from "@/app/api/services/itrService";
import { getTDSRecords } from "@/app/api/services/tdsService";
import { getROCRecords } from "@/app/api/services/rocService";
import { getTasks } from "@/app/api/services/taskService";


// ======================================================
// REPORT CARD
// ======================================================

const ReportCard = ({ title, icon: Icon, rows }) => {
  return (
    <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
          <Icon
            size={20}
            className="text-blue-600 dark:text-blue-400"
          />
        </div>

        <h3 className="text-lg font-bold text-black dark:text-white">
          {title}
        </h3>
      </div>

      {/* Rows */}
      <div className="space-y-1">
        {rows.map((row, index) => (
          <div
            key={`${row.label}-${index}`}
            className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700 last:border-0"
          >
            <span className="text-sm text-slate-600 dark:text-slate-400">
              {row.label}
            </span>

            <span className="text-sm font-semibold text-black dark:text-white">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};


// ======================================================
// REPORTS SECTION
// ======================================================

export const ReportsSection = () => {
  // ====================================================
  // STATES
  // ====================================================

  const [clients, setClients] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [gstReturns, setGSTReturns] = useState([]);
  const [itrReturns, setITRReturns] = useState([]);
  const [tdsRecords, setTDSRecords] = useState([]);
  const [rocRecords, setROCRecords] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // ====================================================
  // FETCH ALL REPORT DATA
  // ====================================================

  const loadReportData = async () => {
    try {
      setLoading(true);
      setError("");

      const [
        clientsData,
        transactionsData,
        invoicesData,
        gstData,
        itrData,
        tdsData,
        rocData,
        tasksData,
      ] = await Promise.all([
        getClients(),
        getTransactions(),
        getInvoices(),
        getGSTReturns(),
        getITRReturns(),
        getTDSRecords(),
        getROCRecords(),
        getTasks(),
      ]);

      setClients(Array.isArray(clientsData) ? clientsData : []);
      setTransactions(
        Array.isArray(transactionsData)
          ? transactionsData
          : []
      );
      setInvoices(
        Array.isArray(invoicesData)
          ? invoicesData
          : []
      );
      setGSTReturns(
        Array.isArray(gstData)
          ? gstData
          : []
      );
      setITRReturns(
        Array.isArray(itrData)
          ? itrData
          : []
      );
      setTDSRecords(
        Array.isArray(tdsData)
          ? tdsData
          : []
      );
      setROCRecords(
        Array.isArray(rocData)
          ? rocData
          : []
      );
      setTasks(
        Array.isArray(tasksData)
          ? tasksData
          : []
      );
    } catch (error) {
      console.error(
        "Failed to load report data:",
        error
      );

      setError(
        error?.message ||
        "Failed to load report data"
      );
    } finally {
      setLoading(false);
    }
  };


  // ====================================================
  // LOAD ON COMPONENT MOUNT
  // ====================================================

  useEffect(() => {
    loadReportData();
  }, []);


  // ====================================================
  // CLIENT REPORT
  // ====================================================

  const clientReport = useMemo(() => {
    const active = clients.filter(
      (client) =>
        String(client.status || "").toLowerCase() ===
        "active"
    ).length;

    const inactive = clients.filter(
      (client) =>
        String(client.status || "").toLowerCase() ===
        "inactive"
    ).length;

    const suspended = clients.filter(
      (client) =>
        String(client.status || "").toLowerCase() ===
        "suspended"
    ).length;

    return [
      {
        label: "Total Clients",
        value: clients.length,
      },
      {
        label: "Active",
        value: active,
      },
      {
        label: "Inactive",
        value: inactive,
      },
      {
        label: "Suspended",
        value: suspended,
      },
    ];
  }, [clients]);


  // ====================================================
  // FINANCE REPORT
  // ====================================================

  const financeReport = useMemo(() => {
    // -----------------------------------------------
    // Income
    // -----------------------------------------------

    const income = transactions
      .filter(
        (transaction) =>
          String(transaction.type || "").toLowerCase() ===
          "income"
      )
      .reduce(
        (sum, transaction) =>
          sum +
          Number(
            transaction.amount || 0
          ),
        0
      );


    // -----------------------------------------------
    // Expense
    // -----------------------------------------------

    const expense = transactions
      .filter(
        (transaction) =>
          String(transaction.type || "").toLowerCase() ===
          "expense"
      )
      .reduce(
        (sum, transaction) =>
          sum +
          Number(
            transaction.amount || 0
          ),
        0
      );


    // -----------------------------------------------
    // Invoice Amount
    //
    // Your invoice service returns DB invoices.
    // Depending on your invoice schema, amount may
    // be stored as total/subtotal/amount.
    // -----------------------------------------------

    const invoiced = invoices.reduce(
      (sum, invoice) => {
        const amount =
          invoice.total ??
          invoice.amount ??
          invoice.subtotal ??
          0;

        return sum + Number(amount || 0);
      },
      0
    );


    // -----------------------------------------------
    // Collected
    // -----------------------------------------------

    const collected = invoices
      .filter(
        (invoice) =>
          String(invoice.status || "").toLowerCase() ===
          "paid"
      )
      .reduce(
        (sum, invoice) => {
          const amount =
            invoice.total ??
            invoice.amount ??
            invoice.subtotal ??
            0;

          return (
            sum + Number(amount || 0)
          );
        },
        0
      );


    // -----------------------------------------------
    // Outstanding
    // -----------------------------------------------

    const outstanding =
      invoiced - collected;


    // -----------------------------------------------
    // Net Accounting
    // -----------------------------------------------

    const netBalance =
      income - expense;


    return [
      {
        label: "Total Invoiced",
        value: `₹${invoiced.toLocaleString(
          "en-IN"
        )}`,
      },
      {
        label: "Collected",
        value: `₹${collected.toLocaleString(
          "en-IN"
        )}`,
      },
      {
        label: "Outstanding",
        value: `₹${outstanding.toLocaleString(
          "en-IN"
        )}`,
      },
      {
        label: "Net Accounting Balance",
        value: `₹${netBalance.toLocaleString(
          "en-IN"
        )}`,
      },
    ];
  }, [transactions, invoices]);


  // ====================================================
  // COMPLIANCE REPORT
  // ====================================================

  const complianceReport = useMemo(() => {
    const gstFiled = gstReturns.filter(
      (item) =>
        String(item.status || "").toLowerCase() ===
        "filed"
    ).length;

    const itrFiled = itrReturns.filter(
      (item) =>
        String(item.status || "").toLowerCase() ===
        "filed"
    ).length;

    const tdsFiled = tdsRecords.filter(
      (item) =>
        String(item.status || "").toLowerCase() ===
        "filed"
    ).length;

    const rocFiled = rocRecords.filter(
      (item) =>
        String(item.status || "").toLowerCase() ===
        "filed"
    ).length;


    return [
      {
        label: "GST Returns Filed",
        value: `${gstFiled} / ${gstReturns.length}`,
      },
      {
        label: "ITR Filed",
        value: `${itrFiled} / ${itrReturns.length}`,
      },
      {
        label: "TDS Filed",
        value: `${tdsFiled} / ${tdsRecords.length}`,
      },
      {
        label: "ROC Filed",
        value: `${rocFiled} / ${rocRecords.length}`,
      },
    ];
  }, [
    gstReturns,
    itrReturns,
    tdsRecords,
    rocRecords,
  ]);


  // ====================================================
  // TASK REPORT
  // ====================================================

  const taskReport = useMemo(() => {
    const completed = tasks.filter(
      (task) =>
        String(task.status || "").toLowerCase() ===
        "completed"
    ).length;

    const inProgress = tasks.filter(
      (task) =>
        String(task.status || "").toLowerCase() ===
        "in progress"
    ).length;

    const notStarted = tasks.filter(
      (task) =>
        String(task.status || "").toLowerCase() ===
        "not started"
    ).length;


    return [
      {
        label: "Total Tasks",
        value: tasks.length,
      },
      {
        label: "Completed",
        value: completed,
      },
      {
        label: "In Progress",
        value: inProgress,
      },
      {
        label: "Not Started",
        value: notStarted,
      },
    ];
  }, [tasks]);


  // ====================================================
  // LOADING STATE
  // ====================================================

  if (loading) {
    return (
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-black dark:text-white">
            Reports
          </h2>
        </div>

        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-4">
            <RefreshCw
              size={32}
              className="animate-spin text-blue-600"
            />

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Loading report data...
            </p>
          </div>
        </div>
      </motion.div>
    );
  }


  // ====================================================
  // ERROR STATE
  // ====================================================

  if (error) {
    return (
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-black dark:text-white">
            Reports
          </h2>

          <button
            type="button"
            onClick={loadReportData}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            <RefreshCw size={16} />
            Retry
          </button>
        </div>

        <div className="rounded-2xl border border-red-200 bg-red-50 dark:border-red-900/50 dark:bg-red-950/20 p-6">
          <div className="flex items-start gap-3">
            <AlertCircle
              size={22}
              className="text-red-600 dark:text-red-400 mt-0.5"
            />

            <div>
              <h3 className="font-semibold text-red-700 dark:text-red-400">
                Failed to load reports
              </h3>

              <p className="mt-1 text-sm text-red-600 dark:text-red-300">
                {error}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }


  // ====================================================
  // MAIN UI
  // ====================================================

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="space-y-6"
    >
      {/* ==================================================
          HEADER
      ================================================== */}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-black dark:text-white">
            Reports
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Overview of your clients, finances,
            compliance and tasks.
          </p>
        </div>

        <button
          type="button"
          onClick={loadReportData}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>


      {/* ==================================================
          REPORT CARDS
      ================================================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ReportCard
          title="Client Summary"
          icon={Users}
          rows={clientReport}
        />

        <ReportCard
          title="Finance Summary"
          icon={IndianRupee}
          rows={financeReport}
        />

        <ReportCard
          title="Compliance Summary"
          icon={FileCheck2}
          rows={complianceReport}
        />

        <ReportCard
          title="Task Summary"
          icon={ListTodo}
          rows={taskReport}
        />
      </div>
    </motion.div>
  );
};

export default ReportsSection;