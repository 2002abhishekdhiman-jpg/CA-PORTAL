"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Clock,
  IndianRupee,
  AlertCircle,
  CheckCircle,
  CalendarDays,
  FileText,
  FolderOpen,
  Bell,
  RefreshCw,
  BriefcaseBusiness,
  Receipt,
  FileCheck2,
  Landmark,
  Calculator,
  ClipboardList,
  UserCheck,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import { StatCard } from "@/app/components/dashboard/StatCard";

import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

/* =========================================================
   HELPERS
========================================================= */

const getId = (item) => item?._id || item?.id || item?.ID || null;

const firstValue = (...values) => {
  for (const value of values) {
    if (
      value !== undefined &&
      value !== null &&
      value !== ""
    ) {
      return value;
    }
  }

  return null;
};

const normalizeStatus = (value) => {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ");
};

const getClientName = (item) => {
  return (
    firstValue(
      item?.clientName,
      item?.client?.clientName,
      item?.client?.name,
      item?.client?.fullName,
      item?.customerName,
      item?.partyName,
      item?.name
    ) || "Unknown Client"
  );
};

const getAmount = (item) => {
  const amount = firstValue(
    item?.total,
    item?.totalAmount,
    item?.amount,
    item?.grandTotal,
    item?.netAmount,
    item?.invoiceAmount,
    item?.subtotal,
    0
  );

  const number = Number(amount);

  return Number.isFinite(number) ? number : 0;
};

const getTransactionAmount = (item) => {
  const amount = firstValue(
    item?.amount,
    item?.total,
    item?.totalAmount,
    item?.value,
    item?.credit,
    item?.debit,
    0
  );

  const number = Number(amount);

  return Number.isFinite(number) ? number : 0;
};

const formatCurrency = (value) => {
  const number = Number(value || 0);

  return `₹${number.toLocaleString("en-IN")}`;
};

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value).slice(0, 10) || "—";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const isFiled = (item) => {
  const status = normalizeStatus(item?.status);

  return [
    "filed",
    "completed",
    "complete",
    "submitted",
    "approved",
    "paid",
  ].includes(status);
};

const isCompleted = (item) => {
  const status = normalizeStatus(item?.status);

  return [
    "completed",
    "complete",
    "done",
    "closed",
    "resolved",
  ].includes(status);
};

const isPaid = (item) => {
  return normalizeStatus(item?.status) === "paid";
};

const normalizeArrayResponse = (result) => {
  if (!result) return [];

  if (Array.isArray(result)) {
    return result;
  }

  if (Array.isArray(result.data)) {
    return result.data;
  }

  if (Array.isArray(result.data?.data)) {
    return result.data.data;
  }

  if (Array.isArray(result.data?.items)) {
    return result.data.items;
  }

  if (Array.isArray(result.items)) {
    return result.items;
  }

  if (Array.isArray(result.results)) {
    return result.results;
  }

  if (Array.isArray(result.docs)) {
    return result.docs;
  }

  return [];
};

const normalizeObjectResponse = (result) => {
  if (!result) return null;

  if (result.data && !Array.isArray(result.data)) {
    return result.data;
  }

  if (result.profile) {
    return result.profile;
  }

  if (result.user) {
    return result.user;
  }

  if (result.currentUser) {
    return result.currentUser;
  }

  return result;
};

/* =========================================================
   API HELPER
========================================================= */

const fetchAPI = async (url) => {
  const response = await fetch(url, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
    headers: {
      Accept: "application/json",
    },
  });

  let result = null;

  try {
    result = await response.json();
  } catch {
    result = null;
  }

  if (!response.ok) {
    throw new Error(
      result?.message ||
        result?.error ||
        `Failed to fetch ${url}`
    );
  }

  return result;
};

/* =========================================================
   API CONFIG
========================================================= */

const API_CONFIG = {
  clients: [
    "/api/clients",
    "/api/client",
  ],

  invoices: [
    "/api/invoices",
    "/api/invoice",
  ],

  tasks: [
    "/api/tasks",
    "/api/task",
  ],

  meetings: [
    "/api/meetings",
    "/api/meeting",
  ],

  gst: [
    "/api/gst-returns",
  ],

  itr: [
    "/api/itr-returns",
  ],

  tds: [
    "/api/tds-returns",
  ],

  roc: [
    "/api/roc-returns",
  ],

  accounting: [
    "/api/accounting",
    "/api/transactions",
  ],

  documents: [
    "/api/documents",
    "/api/document",
  ],

  notifications: [
    "/api/notifications",
    "/api/notification",
  ],

  profile: [
    "/api/profile",
  ],

  currentUser: [
    "/api/auth/me",
  ],
};

/* =========================================================
   FETCH FIRST WORKING ENDPOINT
========================================================= */

const fetchFirstWorking = async (urls) => {
  let lastError = null;

  for (const url of urls) {
    try {
      return await fetchAPI(url);
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error("API request failed");
};

/* =========================================================
   OVERVIEW
========================================================= */

export const OverviewSection = () => {
  /* =======================================================
     STATE
  ======================================================= */

  const [clients, setClients] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [meetings, setMeetings] = useState([]);

  const [gstReturns, setGstReturns] = useState([]);
  const [itrReturns, setItrReturns] = useState([]);
  const [tdsRecords, setTdsRecords] = useState([]);
  const [rocRecords, setRocRecords] = useState([]);

  const [transactions, setTransactions] = useState([]);

  const [documents, setDocuments] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const [profile, setProfile] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [errors, setErrors] = useState({});

  /* =======================================================
     CURRENT USER
  ======================================================= */

  const loadCurrentUser = useCallback(async () => {
    try {
      const result = await fetchFirstWorking(
        API_CONFIG.currentUser
      );

      const user = normalizeObjectResponse(result);

      if (user) {
        setCurrentUser(user);
      }

      return user;
    } catch (error) {
      console.warn(
        "Current user API unavailable:",
        error
      );

      try {
        const stored =
          localStorage.getItem("currentUser") ||
          localStorage.getItem("user");

        if (stored) {
          const parsed = JSON.parse(stored);

          setCurrentUser(parsed);

          return parsed;
        }
      } catch {
        // Ignore localStorage errors.
      }

      return null;
    }
  }, []);

  /* =======================================================
     LOAD ALL DATABASE DATA
  ======================================================= */

  const loadOverviewData = useCallback(
    async (showRefresh = false) => {
      try {
        if (showRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setErrors({});

        const apiEntries = [
          ["clients", API_CONFIG.clients],
          ["invoices", API_CONFIG.invoices],
          ["tasks", API_CONFIG.tasks],
          ["meetings", API_CONFIG.meetings],
          ["gst", API_CONFIG.gst],
          ["itr", API_CONFIG.itr],
          ["tds", API_CONFIG.tds],
          ["roc", API_CONFIG.roc],
          ["accounting", API_CONFIG.accounting],
          ["documents", API_CONFIG.documents],
          ["notifications", API_CONFIG.notifications],
          ["profile", API_CONFIG.profile],
        ];

        const results =
          await Promise.allSettled(
            apiEntries.map(
              async ([key, urls]) => {
                const result =
                  await fetchFirstWorking(urls);

                return {
                  key,
                  result,
                };
              }
            )
          );

        const failed = {};

        results.forEach((result) => {
          if (result.status === "rejected") {
            failed[
              apiEntries[
                results.indexOf(result)
              ]?.[0] || "unknown"
            ] = true;
          }
        });

        setErrors(failed);

        results.forEach((result) => {
          if (result.status !== "fulfilled") {
            return;
          }

          const { key, result: apiResult } =
            result.value;

          switch (key) {
            case "clients":
              setClients(
                normalizeArrayResponse(apiResult)
              );
              break;

            case "invoices":
              setInvoices(
                normalizeArrayResponse(apiResult)
              );
              break;

            case "tasks":
              setTasks(
                normalizeArrayResponse(apiResult)
              );
              break;

            case "meetings":
              setMeetings(
                normalizeArrayResponse(apiResult)
              );
              break;

            case "gst":
              setGstReturns(
                normalizeArrayResponse(apiResult)
              );
              break;

            case "itr":
              setItrReturns(
                normalizeArrayResponse(apiResult)
              );
              break;

            case "tds":
              setTdsRecords(
                normalizeArrayResponse(apiResult)
              );
              break;

            case "roc":
              setRocRecords(
                normalizeArrayResponse(apiResult)
              );
              break;

            case "accounting":
              setTransactions(
                normalizeArrayResponse(apiResult)
              );
              break;

            case "documents":
              setDocuments(
                normalizeArrayResponse(apiResult)
              );
              break;

            case "notifications":
              setNotifications(
                normalizeArrayResponse(apiResult)
              );
              break;

            case "profile":
              setProfile(
                normalizeObjectResponse(apiResult)
              );
              break;

            default:
              break;
          }
        });
      } catch (error) {
        console.error(
          "Overview loading error:",
          error
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  /* =======================================================
     INITIAL LOAD
  ======================================================= */

  useEffect(() => {
    let mounted = true;

    const initialize = async () => {
      await loadCurrentUser();

      if (!mounted) return;

      await loadOverviewData(false);
    };

    initialize();

    return () => {
      mounted = false;
    };
  }, [
    loadCurrentUser,
    loadOverviewData,
  ]);

  /* =======================================================
     STATISTICS
  ======================================================= */

  const stats = useMemo(() => {
    const totalClients = clients.length;

    const activeClients = clients.filter(
      (client) =>
        normalizeStatus(client?.status) ===
        "active"
    ).length;

    const inactiveClients =
      totalClients - activeClients;

    const totalInvoices = invoices.length;

    const paidInvoices = invoices.filter(
      isPaid
    );

    const pendingInvoices = invoices.filter(
      (invoice) => {
        const status = normalizeStatus(
          invoice?.status
        );

        return [
          "pending",
          "unpaid",
          "overdue",
          "partially paid",
          "partial",
        ].includes(status);
      }
    );

    const totalRevenue = invoices.reduce(
      (sum, invoice) =>
        sum + getAmount(invoice),
      0
    );

    const paidRevenue = paidInvoices.reduce(
      (sum, invoice) =>
        sum + getAmount(invoice),
      0
    );

    const pendingRevenue =
      pendingInvoices.reduce(
        (sum, invoice) =>
          sum + getAmount(invoice),
        0
      );

    const pendingGST =
      gstReturns.filter(
        (item) => !isFiled(item)
      ).length;

    const filedGST =
      gstReturns.length - pendingGST;

    const pendingITR =
      itrReturns.filter(
        (item) => !isFiled(item)
      ).length;

    const filedITR =
      itrReturns.length - pendingITR;

    const pendingTDS =
      tdsRecords.filter(
        (item) => !isFiled(item)
      ).length;

    const filedTDS =
      tdsRecords.length - pendingTDS;

    const pendingROC =
      rocRecords.filter(
        (item) => !isFiled(item)
      ).length;

    const filedROC =
      rocRecords.length - pendingROC;

    const pendingTasks =
      tasks.filter(
        (task) => !isCompleted(task)
      ).length;

    const completedTasks =
      tasks.filter(isCompleted).length;

    const scheduledMeetings =
      meetings.filter(
        (meeting) =>
          [
            "scheduled",
            "confirmed",
            "upcoming",
          ].includes(
            normalizeStatus(
              meeting?.status
            )
          )
      ).length;

    const completedMeetings =
      meetings.filter(
        (meeting) =>
          normalizeStatus(
            meeting?.status
          ) === "completed"
      ).length;

    const unreadNotifications =
      notifications.filter(
        (notification) =>
          notification?.read !== true &&
          notification?.isRead !== true
      ).length;

    const totalIncome =
      transactions
        .filter((transaction) => {
          const type = normalizeStatus(
            transaction?.type
          );

          return [
            "income",
            "credit",
            "sale",
            "sales",
          ].includes(type);
        })
        .reduce(
          (sum, transaction) =>
            sum +
            getTransactionAmount(
              transaction
            ),
          0
        );

    const totalExpense =
      transactions
        .filter((transaction) => {
          const type = normalizeStatus(
            transaction?.type
          );

          return [
            "expense",
            "debit",
            "purchase",
            "purchases",
          ].includes(type);
        })
        .reduce(
          (sum, transaction) =>
            sum +
            getTransactionAmount(
              transaction
            ),
          0
        );

    const accountingBalance =
      totalIncome - totalExpense;

    return {
      totalClients,
      activeClients,
      inactiveClients,

      totalInvoices,
      paidInvoices: paidInvoices.length,
      pendingInvoices: pendingInvoices.length,

      totalRevenue,
      paidRevenue,
      pendingRevenue,

      totalGST: gstReturns.length,
      filedGST,
      pendingGST,

      totalITR: itrReturns.length,
      filedITR,
      pendingITR,

      totalTDS: tdsRecords.length,
      filedTDS,
      pendingTDS,

      totalROC: rocRecords.length,
      filedROC,
      pendingROC,

      totalTasks: tasks.length,
      pendingTasks,
      completedTasks,

      totalMeetings: meetings.length,
      scheduledMeetings,
      completedMeetings,

      totalDocuments: documents.length,

      totalNotifications:
        notifications.length,

      unreadNotifications,

      totalTransactions:
        transactions.length,

      totalIncome,
      totalExpense,
      accountingBalance,
    };
  }, [
    clients,
    invoices,
    tasks,
    meetings,
    gstReturns,
    itrReturns,
    tdsRecords,
    rocRecords,
    transactions,
    documents,
    notifications,
  ]);

  /* =======================================================
     REVENUE CHART
  ======================================================= */

  const revenueData = useMemo(() => {
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const data = months.map((month) => ({
      name: month,
      revenue: 0,
      collected: 0,
    }));

    invoices.forEach((invoice) => {
      const dateValue = firstValue(
        invoice?.issueDate,
        invoice?.invoiceDate,
        invoice?.createdAt
      );

      if (!dateValue) return;

      const date = new Date(dateValue);

      if (Number.isNaN(date.getTime())) {
        return;
      }

      const amount = getAmount(invoice);

      const month =
        date.getMonth();

      data[month].revenue += amount;

      if (isPaid(invoice)) {
        data[month].collected += amount;
      }
    });

    return data;
  }, [invoices]);

  /* =======================================================
     TASK CHART
  ======================================================= */

  const taskData = useMemo(() => {
    const statuses = [
      "Not Started",
      "In Progress",
      "Waiting",
      "Completed",
    ];

    return statuses.map((status) => ({
      name: status,
      value: tasks.filter(
        (task) =>
          normalizeStatus(
            task?.status
          ) === normalizeStatus(status)
      ).length,
    }));
  }, [tasks]);

  /* =======================================================
     UPCOMING DEADLINES
  ======================================================= */

  const upcomingDeadlines = useMemo(() => {
    const deadlines = [];

    const addDeadline = ({
      item,
      type,
      title,
      date,
    }) => {
      if (!date) return;

      const parsed = new Date(date);

      if (
        Number.isNaN(
          parsed.getTime()
        )
      ) {
        return;
      }

      deadlines.push({
        id:
          getId(item) ||
          `${type}-${title}-${date}`,

        type,

        client:
          getClientName(item),

        title,

        dueDate: date,

        status: item?.status || "Pending",
      });
    };

    invoices.forEach((invoice) => {
      if (
        !isPaid(invoice)
      ) {
        addDeadline({
          item: invoice,
          type: "Invoice",
          title:
            firstValue(
              invoice?.invoiceNumber,
              invoice?.number,
              "Invoice"
            ),
          date:
            firstValue(
              invoice?.dueDate,
              invoice?.paymentDueDate
            ),
        });
      }
    });

    tasks.forEach((task) => {
      if (!isCompleted(task)) {
        addDeadline({
          item: task,
          type: "Task",
          title:
            firstValue(
              task?.title,
              task?.name,
              "Task"
            ),
          date:
            firstValue(
              task?.dueDate,
              task?.deadline,
              task?.date
            ),
        });
      }
    });

    gstReturns.forEach((item) => {
      if (!isFiled(item)) {
        addDeadline({
          item,
          type: "GST",
          title:
            firstValue(
              item?.returnType,
              item?.formType,
              "GST Return"
            ),
          date: item?.dueDate,
        });
      }
    });

    itrReturns.forEach((item) => {
      if (!isFiled(item)) {
        addDeadline({
          item,
          type: "ITR",
          title:
            firstValue(
              item?.returnType,
              item?.formType,
              "ITR Return"
            ),
          date: item?.dueDate,
        });
      }
    });

    tdsRecords.forEach((item) => {
      if (!isFiled(item)) {
        addDeadline({
          item,
          type: "TDS",
          title:
            firstValue(
              item?.formType,
              item?.returnType,
              "TDS Return"
            ),
          date: item?.dueDate,
        });
      }
    });

    rocRecords.forEach((item) => {
      if (!isFiled(item)) {
        addDeadline({
          item,
          type: "ROC",
          title:
            firstValue(
              item?.formType,
              item?.returnType,
              item?.formName,
              "ROC Filing"
            ),
          date: item?.dueDate,
        });
      }
    });

    return deadlines
      .sort(
        (a, b) =>
          new Date(a.dueDate) -
          new Date(b.dueDate)
      )
      .slice(0, 8);
  }, [
    invoices,
    tasks,
    gstReturns,
    itrReturns,
    tdsRecords,
    rocRecords,
  ]);

  /* =======================================================
     CLIENT HEALTH
  ======================================================= */

  const clientHealth = useMemo(() => {
    const pendingInvoiceClientIds =
      new Set();

    const pendingGSTClientIds =
      new Set();

    const pendingITRClientIds =
      new Set();

    invoices.forEach((invoice) => {
      if (!isPaid(invoice)) {
        const id =
          firstValue(
            invoice?.clientId,
            invoice?.client?._id,
            invoice?.client?._id
          );

        if (id) {
          pendingInvoiceClientIds.add(
            String(id)
          );
        }
      }
    });

    gstReturns.forEach((item) => {
      if (!isFiled(item)) {
        const id =
          firstValue(
            item?.clientId,
            item?.client?._id
          );

        if (id) {
          pendingGSTClientIds.add(
            String(id)
          );
        }
      }
    });

    itrReturns.forEach((item) => {
      if (!isFiled(item)) {
        const id =
          firstValue(
            item?.clientId,
            item?.client?._id
          );

        if (id) {
          pendingITRClientIds.add(
            String(id)
          );
        }
      }
    });

    return {
      total: clients.length,

      active: clients.filter(
        (client) =>
          normalizeStatus(
            client?.status
          ) === "active"
      ).length,

      inactive: clients.filter(
        (client) =>
          normalizeStatus(
            client?.status
          ) !== "active"
      ).length,

      pendingInvoiceClients:
        pendingInvoiceClientIds.size,

      pendingGSTClients:
        pendingGSTClientIds.size,

      pendingITRClients:
        pendingITRClientIds.size,
    };
  }, [
    clients,
    invoices,
    gstReturns,
    itrReturns,
  ]);

  /* =======================================================
     TODAY SCHEDULE
  ======================================================= */

  const todaySchedule = useMemo(() => {
    const now = new Date();

    const today =
      `${now.getFullYear()}-${String(
        now.getMonth() + 1
      ).padStart(2, "0")}-${String(
        now.getDate()
      ).padStart(2, "0")}`;

    const sameDate = (value) => {
      if (!value) return false;

      const date = new Date(value);

      if (Number.isNaN(date.getTime())) {
        return (
          String(value).slice(0, 10) ===
          today
        );
      }

      const formatted =
        `${date.getFullYear()}-${String(
          date.getMonth() + 1
        ).padStart(2, "0")}-${String(
          date.getDate()
        ).padStart(2, "0")}`;

      return formatted === today;
    };

    return {
      meetings: meetings.filter(
        (meeting) =>
          sameDate(
            firstValue(
              meeting?.date,
              meeting?.meetingDate,
              meeting?.startDate
            )
          ) &&
          !isCompleted(meeting)
      ),

      tasks: tasks.filter(
        (task) =>
          sameDate(
            firstValue(
              task?.dueDate,
              task?.deadline,
              task?.date
            )
          ) &&
          !isCompleted(task)
      ),

      invoices: invoices.filter(
        (invoice) =>
          sameDate(
            firstValue(
              invoice?.dueDate,
              invoice?.paymentDueDate
            )
          ) &&
          !isPaid(invoice)
      ),
    };
  }, [
    meetings,
    tasks,
    invoices,
  ]);

  /* =======================================================
     MONTHLY PERFORMANCE
  ======================================================= */

  const monthlyPerformance =
    useMemo(() => {
      const now = new Date();

      const month =
        now.getMonth();

      const year =
        now.getFullYear();

      const monthInvoices =
        invoices.filter(
          (invoice) => {
            const value =
              firstValue(
                invoice?.issueDate,
                invoice?.invoiceDate,
                invoice?.createdAt
              );

            if (!value) return false;

            const date =
              new Date(value);

            if (
              Number.isNaN(
                date.getTime()
              )
            ) {
              return false;
            }

            return (
              date.getMonth() ===
                month &&
              date.getFullYear() ===
                year
            );
          }
        );

      const monthClients =
        clients.filter(
          (client) => {
            if (!client?.createdAt) {
              return false;
            }

            const date =
              new Date(
                client.createdAt
              );

            if (
              Number.isNaN(
                date.getTime()
              )
            ) {
              return false;
            }

            return (
              date.getMonth() ===
                month &&
              date.getFullYear() ===
                year
            );
          }
        );

      return {
        revenue:
          monthInvoices.reduce(
            (sum, invoice) =>
              sum +
              getAmount(invoice),
            0
          ),

        collections:
          monthInvoices
            .filter(isPaid)
            .reduce(
              (sum, invoice) =>
                sum +
                getAmount(invoice),
              0
            ),

        invoices:
          monthInvoices.length,

        newClients:
          monthClients.length,
      };
    }, [
      clients,
      invoices,
    ]);

  /* =======================================================
     RECENT ACTIVITIES
  ======================================================= */

  const recentActivities =
    useMemo(() => {
      const all = [];

      const addActivities = (
        items,
        type,
        getTitle
      ) => {
        items.forEach((item) => {
          const createdAt =
            firstValue(
              item?.createdAt,
              item?.updatedAt,
              item?.date,
              item?.issueDate
            );

          all.push({
            id:
              getId(item) ||
              `${type}-${Math.random()}`,

            type,

            title:
              getTitle(item),

            createdAt,
          });
        });
      };

      addActivities(
        clients,
        "client",
        (item) =>
          `New client ${
            firstValue(
              item?.clientName,
              item?.name,
              "Client"
            )
          } added`
      );

      addActivities(
        invoices,
        "invoice",
        (item) =>
          `Invoice ${
            firstValue(
              item?.invoiceNumber,
              item?.number,
              "Invoice"
            )
          } - ${
            firstValue(
              item?.status,
              "Created"
            )
          }`
      );

      addActivities(
        gstReturns,
        "gst",
        (item) =>
          `GST Return ${
            firstValue(
              item?.returnType,
              item?.formType,
              ""
            )
          } - ${getClientName(
            item
          )}`
      );

      addActivities(
        itrReturns,
        "itr",
        (item) =>
          `ITR Return - ${getClientName(
            item
          )}`
      );

      addActivities(
        tdsRecords,
        "tds",
        (item) =>
          `TDS Return - ${getClientName(
            item
          )}`
      );

      addActivities(
        rocRecords,
        "roc",
        (item) =>
          `ROC Filing - ${getClientName(
            item
          )}`
      );

      addActivities(
        tasks,
        "task",
        (item) =>
          `Task "${
            firstValue(
              item?.title,
              item?.name,
              "Task"
            )
          }" - ${
            firstValue(
              item?.status,
              "Created"
            )
          }`
      );

      addActivities(
        meetings,
        "meeting",
        (item) =>
          `Meeting ${
            firstValue(
              item?.title,
              "Scheduled"
            )
          }`
      );

      addActivities(
        documents,
        "document",
        (item) =>
          `Document ${
            firstValue(
              item?.name,
              item?.fileName,
              item?.title,
              "Uploaded"
            )
          }`
      );

      addActivities(
        transactions,
        "accounting",
        (item) =>
          `Accounting ${
            firstValue(
              item?.description,
              item?.title,
              item?.type,
              "Transaction"
            )
          }`
      );

      return all
        .filter((item) => item.createdAt)
        .sort(
          (a, b) =>
            new Date(
              b.createdAt
            ) -
            new Date(
              a.createdAt
            )
        )
        .slice(0, 10);
    }, [
      clients,
      invoices,
      gstReturns,
      itrReturns,
      tdsRecords,
      rocRecords,
      tasks,
      meetings,
      documents,
      transactions,
    ]);

  /* =======================================================
     SMART INSIGHTS
  ======================================================= */

  const smartInsights =
    useMemo(() => {
      const result = [];

      if (
        stats.paidRevenue > 0
      ) {
        result.push({
          type: "success",
          title: `${formatCurrency(
            stats.paidRevenue
          )} collected from paid invoices.`,
        });
      }

      if (
        stats.pendingRevenue > 0
      ) {
        result.push({
          type: "warning",
          title: `${formatCurrency(
            stats.pendingRevenue
          )} outstanding invoice amount.`,
        });
      }

      const pendingReturns =
        stats.pendingGST +
        stats.pendingITR +
        stats.pendingTDS +
        stats.pendingROC;

      if (pendingReturns > 0) {
        result.push({
          type: "danger",
          title: `${pendingReturns} return/filling item(s) are pending.`,
        });
      }

      if (
        stats.pendingTasks > 0
      ) {
        result.push({
          type: "warning",
          title: `${stats.pendingTasks} task(s) are still pending.`,
        });
      }

      if (
        todaySchedule.meetings.length >
        0
      ) {
        result.push({
          type: "info",
          title: `${todaySchedule.meetings.length} meeting(s) scheduled today.`,
        });
      }

      if (
        stats.unreadNotifications >
        0
      ) {
        result.push({
          type: "primary",
          title: `${stats.unreadNotifications} unread notification(s).`,
        });
      }

      if (
        result.length === 0
      ) {
        result.push({
          type: "success",
          title:
            "Everything looks good. No urgent action required.",
        });
      }

      return result;
    }, [
      stats,
      todaySchedule,
    ]);

  /* =======================================================
     COLORS
  ======================================================= */

  const COLORS = [
    "#ef4444",
    "#eab308",
    "#3b82f6",
    "#10b981",
  ];

  /* =======================================================
     LOADING
  ======================================================= */

  if (loading) {
    return (
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        className="min-h-[400px] flex items-center justify-center"
      >
        <div className="flex flex-col items-center gap-4">
          <RefreshCw
            size={36}
            className="animate-spin text-blue-600"
          />

          <p className="text-slate-500 dark:text-slate-400">
            Loading dashboard data...
          </p>
        </div>
      </motion.div>
    );
  }

  /* =======================================================
     MAIN UI
  ======================================================= */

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
      {/* ===================================================
          API WARNING
      =================================================== */}

      {Object.keys(errors).length > 0 && (
        <div className="rounded-xl border border-orange-200 bg-orange-50 dark:bg-orange-950/30 dark:border-orange-900 p-4">
          <div className="flex flex-col sm:flex-row justify-between gap-3">
            <div>
              <p className="font-semibold text-orange-800 dark:text-orange-300">
                Some dashboard data could not be loaded.
              </p>

              <p className="text-sm text-orange-700 dark:text-orange-400 mt-1">
                Other database sections are still being
                displayed normally.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                loadOverviewData(true)
              }
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
            >
              <RefreshCw size={15} />
              Retry
            </button>
          </div>
        </div>
      )}

      {/* ===================================================
          WELCOME HEADER
      =================================================== */}

      <div className="relative w-full overflow-hidden rounded-2xl p-6 text-slate-900 dark:text-white shadow-xl border border-slate-200 dark:border-white/10 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-950 dark:via-indigo-950 dark:to-slate-950">
        <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-blue-400/30 dark:bg-blue-600/25 blur-3xl" />

        <div className="absolute -top-16 right-10 h-64 w-64 rounded-full bg-indigo-400/25 dark:bg-indigo-500/25 blur-3xl" />

        <div className="absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-purple-400/25 dark:bg-purple-600/25 blur-3xl" />

        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Welcome{" "}
              {firstValue(
                profile?.name,
                profile?.fullName,
                currentUser?.name,
                currentUser?.fullName,
                "CA"
              )}{" "}
              👋
            </h1>

            <p className="text-blue-700 dark:text-blue-200/90 mt-2 text-base">
              CyberShoora CA Management Dashboard
            </p>

            <p className="text-sm text-slate-500 dark:text-blue-200/70 mt-2">
              {new Date().toLocaleDateString(
                "en-IN",
                {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }
              )}
            </p>
          </div>

          <div className="w-full lg:w-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <MiniStat
                title="Clients"
                value={stats.totalClients}
              />

              <MiniStat
                title="Invoices"
                value={stats.totalInvoices}
              />

              <MiniStat
                title="Tasks"
                value={stats.totalTasks}
              />

              <MiniStat
                title="Documents"
                value={stats.totalDocuments}
              />
            </div>

            <div className="flex justify-end mt-3">
              <button
                type="button"
                onClick={() =>
                  loadOverviewData(true)
                }
                disabled={refreshing}
                className="inline-flex items-center gap-2 rounded-lg bg-white/70 dark:bg-white/10 border border-white/70 dark:border-white/10 px-4 py-2 text-sm font-semibold hover:bg-white dark:hover:bg-white/20 transition disabled:opacity-60"
              >
                <RefreshCw
                  size={15}
                  className={
                    refreshing
                      ? "animate-spin"
                      : ""
                  }
                />

                {refreshing
                  ? "Refreshing..."
                  : "Refresh Data"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================
          ALL MODULE COUNTS
      =================================================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        <StatCard
          title="Clients"
          value={stats.totalClients}
          icon={Users}
          color="blue"
        />

        <StatCard
          title="Invoices"
          value={stats.totalInvoices}
          icon={Receipt}
          color="green"
        />

        <StatCard
          title="GST Returns"
          value={stats.totalGST}
          icon={FileText}
          color="orange"
        />

        <StatCard
          title="ITR Returns"
          value={stats.totalITR}
          icon={FileCheck2}
          color="purple"
        />

        <StatCard
          title="TDS Returns"
          value={stats.totalTDS}
          icon={Landmark}
          color="cyan"
        />

        <StatCard
          title="ROC Filings"
          value={stats.totalROC}
          icon={BriefcaseBusiness}
          color="red"
        />

        <StatCard
          title="Accounting"
          value={stats.totalTransactions}
          icon={Calculator}
          color="green"
        />

        <StatCard
          title="Tasks"
          value={stats.totalTasks}
          icon={ClipboardList}
          color="cyan"
        />

        <StatCard
          title="Meetings"
          value={stats.totalMeetings}
          icon={CalendarDays}
          color="purple"
        />

        <StatCard
          title="Documents"
          value={stats.totalDocuments}
          icon={FolderOpen}
          color="blue"
        />

        <StatCard
          title="Notifications"
          value={stats.totalNotifications}
          icon={Bell}
          color="red"
        />

        <StatCard
          title="Unread"
          value={stats.unreadNotifications}
          icon={AlertCircle}
          color="orange"
        />
      </div>

      {/* ===================================================
          FINANCIAL STATS
      =================================================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Revenue"
          value={formatCurrency(
            stats.totalRevenue
          )}
          icon={IndianRupee}
          color="green"
        />

        <StatCard
          title="Collected"
          value={formatCurrency(
            stats.paidRevenue
          )}
          icon={CheckCircle}
          color="blue"
        />

        <StatCard
          title="Outstanding"
          value={formatCurrency(
            stats.pendingRevenue
          )}
          icon={AlertCircle}
          color="orange"
        />

        <StatCard
          title="Accounting Balance"
          value={formatCurrency(
            stats.accountingBalance
          )}
          icon={
            stats.accountingBalance >= 0
              ? TrendingUp
              : TrendingDown
          }
          color={
            stats.accountingBalance >= 0
              ? "green"
              : "red"
          }
        />
      </div>

      {/* ===================================================
          REVENUE + TASK CHART
      =================================================== */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-lg font-bold text-black dark:text-white">
                Revenue Overview
              </h3>

              <p className="text-sm text-slate-500">
                Invoice data from database
              </p>
            </div>

            <span className="text-sm font-semibold text-green-600">
              {formatCurrency(
                stats.paidRevenue
              )}{" "}
              collected
            </span>
          </div>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <LineChart
              data={revenueData}
            >
              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis dataKey="name" />

              <YAxis />

              <Tooltip
                formatter={(value) =>
                  formatCurrency(value)
                }
              />

              <Legend />

              <Line
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 4 }}
              />

              <Line
                type="monotone"
                dataKey="collected"
                name="Collected"
                stroke="#16a34a"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-bold text-black dark:text-white mb-4">
            Task Status
          </h3>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={taskData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) =>
                  entry.value > 0
                    ? `${entry.name}: ${entry.value}`
                    : ""
                }
                outerRadius={85}
                dataKey="value"
              >
                {taskData.map(
                  (entry, index) => (
                    <Cell
                      key={`task-${index}`}
                      fill={
                        COLORS[index]
                      }
                    />
                  )
                )}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ===================================================
          ACCOUNTING
      =================================================== */}

      <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-5">
          <Calculator
            className="text-blue-600"
            size={24}
          />

          <div>
            <h3 className="text-xl font-bold text-black dark:text-white">
              Accounting Summary
            </h3>

            <p className="text-sm text-slate-500">
              Live accounting database data
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <SummaryCard
            title="Income"
            value={formatCurrency(
              stats.totalIncome
            )}
            className="bg-green-50 dark:bg-green-900/20"
            textClass="text-green-600"
          />

          <SummaryCard
            title="Expense"
            value={formatCurrency(
              stats.totalExpense
            )}
            className="bg-red-50 dark:bg-red-900/20"
            textClass="text-red-600"
          />

          <SummaryCard
            title="Balance"
            value={formatCurrency(
              stats.accountingBalance
            )}
            className="bg-blue-50 dark:bg-blue-900/20"
            textClass="text-blue-600"
          />
        </div>
      </div>

      {/* ===================================================
          RETURNS
      =================================================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <ReturnCard
          title="GST Returns"
          total={stats.totalGST}
          filed={stats.filedGST}
          pending={stats.pendingGST}
        />

        <ReturnCard
          title="ITR Returns"
          total={stats.totalITR}
          filed={stats.filedITR}
          pending={stats.pendingITR}
        />

        <ReturnCard
          title="TDS Returns"
          total={stats.totalTDS}
          filed={stats.filedTDS}
          pending={stats.pendingTDS}
        />

        <ReturnCard
          title="ROC Filings"
          total={stats.totalROC}
          filed={stats.filedROC}
          pending={stats.pendingROC}
        />
      </div>

      {/* ===================================================
          CLIENT HEALTH
      =================================================== */}

      <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Client Health
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Live database status
            </p>
          </div>

          <span className="px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-semibold">
            Live
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <HealthCard
            title="Total Clients"
            value={
              clientHealth.total
            }
            icon={Users}
          />

          <HealthCard
            title="Active"
            value={
              clientHealth.active
            }
            icon={UserCheck}
          />

          <HealthCard
            title="Inactive"
            value={
              clientHealth.inactive
            }
            icon={AlertCircle}
          />

          <HealthCard
            title="Pending GST / ITR"
            value={
              clientHealth.pendingGSTClients +
              clientHealth.pendingITRClients
            }
            icon={FileText}
          />

          <HealthCard
            title="Pending Invoice"
            value={
              clientHealth.pendingInvoiceClients
            }
            icon={Receipt}
          />
        </div>
      </div>

      {/* ===================================================
          TODAY SCHEDULE
      =================================================== */}

      <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Today's Schedule
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              Meetings, tasks and invoices
            </p>
          </div>

          <div className="px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
              {new Date().toLocaleDateString(
                "en-IN"
              )}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <ScheduleCard
            title="Meetings"
            icon="📅"
            emptyText="No meetings scheduled today"
            items={
              todaySchedule.meetings
            }
            renderItem={(meeting) => (
              <>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {firstValue(
                    meeting?.title,
                    "Meeting"
                  )}
                </p>

                <p className="text-sm text-slate-500 mt-1">
                  🕒{" "}
                  {firstValue(
                    meeting?.startTime,
                    meeting?.time,
                    "Time not set"
                  )}
                </p>

                <p className="text-xs text-slate-400 mt-1">
                  {getClientName(
                    meeting
                  )}
                </p>
              </>
            )}
          />

          <ScheduleCard
            title="Tasks"
            icon="✅"
            emptyText="No tasks due today"
            items={
              todaySchedule.tasks
            }
            renderItem={(task) => (
              <>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {firstValue(
                    task?.title,
                    task?.name,
                    "Task"
                  )}
                </p>

                <p className="text-sm text-slate-500 mt-1">
                  👤{" "}
                  {getClientName(
                    task
                  )}
                </p>

                <p className="text-xs text-slate-400 mt-1">
                  {firstValue(
                    task?.status,
                    "Pending"
                  )}
                </p>
              </>
            )}
          />

          <ScheduleCard
            title="Invoices"
            icon="📄"
            emptyText="No invoices due today"
            items={
              todaySchedule.invoices
            }
            renderItem={(invoice) => (
              <>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {firstValue(
                    invoice?.invoiceNumber,
                    invoice?.number,
                    "Invoice"
                  )}
                </p>

                <p className="text-sm text-slate-500 mt-1">
                  👤{" "}
                  {getClientName(
                    invoice
                  )}
                </p>

                <p className="text-sm font-semibold text-orange-600 mt-1">
                  {formatCurrency(
                    getAmount(invoice)
                  )}
                </p>
              </>
            )}
          />
        </div>
      </div>

      {/* ===================================================
          UPCOMING DEADLINES
      =================================================== */}

      <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
        <div className="flex justify-between items-center mb-5">
          <div>
            <h3 className="text-xl font-bold text-black dark:text-white">
              Upcoming Deadlines
            </h3>

            <p className="text-sm text-slate-500">
              Pending database records
            </p>
          </div>

          <span className="text-sm text-slate-500">
            Next 8
          </span>
        </div>

        <div className="space-y-3">
          {upcomingDeadlines.length ===
          0 ? (
            <p className="text-slate-500 text-center py-6">
              No upcoming deadlines 🎉
            </p>
          ) : (
            upcomingDeadlines.map(
              (item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900"
                >
                  <div>
                    <p className="font-semibold text-black dark:text-white">
                      {item.title}
                    </p>

                    <p className="text-sm text-slate-500">
                      {item.client}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                      {item.type}
                    </span>

                    <p className="text-sm mt-2 text-red-500">
                      {formatDate(
                        item.dueDate
                      )}
                    </p>
                  </div>
                </div>
              )
            )
          )}
        </div>
      </div>

      {/* ===================================================
          SMART INSIGHTS
      =================================================== */}

      <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-xl font-bold text-black dark:text-white">
            Smart Insights
          </h3>

          <span className="text-sm text-slate-500">
            Live Business Analysis
          </span>
        </div>

        <div className="space-y-3">
          {smartInsights.map(
            (item, index) => (
              <div
                key={index}
                className={`rounded-xl p-4 border-l-4 ${
                  item.type ===
                  "success"
                    ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                    : item.type ===
                      "warning"
                    ? "border-orange-500 bg-orange-50 dark:bg-orange-900/20"
                    : item.type ===
                      "danger"
                    ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                    : "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                }`}
              >
                <p className="font-medium text-black dark:text-white">
                  {item.title}
                </p>
              </div>
            )
          )}
        </div>
      </div>

      {/* ===================================================
          MONTHLY PERFORMANCE
      =================================================== */}

      <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-black dark:text-white">
            Monthly Performance
          </h3>

          <span className="text-sm text-slate-500">
            {new Date().toLocaleString(
              "default",
              {
                month: "long",
              }
            )}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          <PerformanceCard
            title="Revenue"
            value={formatCurrency(
              monthlyPerformance.revenue
            )}
            className="bg-blue-50 dark:bg-blue-900/20"
            textClass="text-blue-600"
          />

          <PerformanceCard
            title="Collections"
            value={formatCurrency(
              monthlyPerformance.collections
            )}
            className="bg-green-50 dark:bg-green-900/20"
            textClass="text-green-600"
          />

          <PerformanceCard
            title="Invoices"
            value={
              monthlyPerformance.invoices
            }
            className="bg-orange-50 dark:bg-orange-900/20"
            textClass="text-orange-600"
          />

          <PerformanceCard
            title="New Clients"
            value={
              monthlyPerformance.newClients
            }
            className="bg-purple-50 dark:bg-purple-900/20"
            textClass="text-purple-600"
          />
        </div>
      </div>

      {/* ===================================================
          RECENT ACTIVITIES
      =================================================== */}

      <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-black dark:text-white">
            Recent Activities
          </h3>

          <p className="text-sm text-slate-500">
            Latest database updates
          </p>
        </div>

        <div className="space-y-3">
          {recentActivities.length ===
          0 ? (
            <div className="py-8 text-center">
              <p className="text-slate-500">
                No recent activities.
              </p>
            </div>
          ) : (
            recentActivities.map(
              (activity) => (
                <div
                  key={`${activity.type}-${activity.id}`}
                  className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700"
                >
                  <div className="w-3 h-3 rounded-full shrink-0 bg-blue-500" />

                  <div className="flex items-center justify-between flex-1 min-w-0 gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-black dark:text-white truncate">
                        {activity.title}
                      </p>

                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {formatDate(
                          activity.createdAt
                        )}
                      </p>
                    </div>

                    <span className="text-[11px] px-2 py-1 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 shrink-0">
                      {activity.type.toUpperCase()}
                    </span>
                  </div>
                </div>
              )
            )
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* =========================================================
   SMALL COMPONENTS
========================================================= */

const MiniStat = ({
  title,
  value,
}) => {
  return (
    <div className="rounded-xl bg-white/60 dark:bg-white/10 backdrop-blur-xl border border-white/70 dark:border-white/10 px-5 py-4 min-w-[120px]">
      <p className="text-xs text-slate-500 dark:text-blue-200/80">
        {title}
      </p>

      <p className="text-2xl font-bold mt-1">
        {value}
      </p>
    </div>
  );
};

const SummaryCard = ({
  title,
  value,
  className,
  textClass,
}) => {
  return (
    <div
      className={`rounded-xl p-5 ${className}`}
    >
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {title}
      </p>

      <p
        className={`text-2xl font-bold mt-2 ${textClass}`}
      >
        {value}
      </p>
    </div>
  );
};

const ReturnCard = ({
  title,
  total,
  filed,
  pending,
}) => {
  return (
    <div className="bg-white dark:bg-black rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow">
      <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400">
        {title}
      </h4>

      <div className="flex items-end gap-3 mt-3">
        <p className="text-3xl font-bold text-slate-900 dark:text-white">
          {total}
        </p>

        <p className="text-xs text-slate-500 mb-1">
          Total
        </p>
      </div>

      <div className="flex justify-between mt-3 text-sm">
        <span className="text-green-600">
          Filed: {filed}
        </span>

        <span className="text-red-500">
          Pending: {pending}
        </span>
      </div>
    </div>
  );
};

const HealthCard = ({
  title,
  value,
  icon: Icon,
}) => {
  return (
    <div className="rounded-2xl p-5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
          {title}
        </p>

        <Icon
          size={20}
          className="text-blue-600"
        />
      </div>

      <p className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
};

const PerformanceCard = ({
  title,
  value,
  className,
  textClass,
}) => {
  return (
    <div
      className={`rounded-xl p-5 ${className}`}
    >
      <p className="text-sm text-slate-500">
        {title}
      </p>

      <p
        className={`text-3xl font-bold mt-2 ${textClass}`}
      >
        {value}
      </p>
    </div>
  );
};

const ScheduleCard = ({
  title,
  icon,
  emptyText,
  items,
  renderItem,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">
          {icon}
        </span>

        <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
          {title}
        </h4>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl bg-slate-100 dark:bg-black p-6 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            {emptyText}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map(
            (item, index) => (
              <div
                key={
                  getId(item) ||
                  `${title}-${index}`
                }
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black p-3"
              >
                {renderItem(item)}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default OverviewSection;