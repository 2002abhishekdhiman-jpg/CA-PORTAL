"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";

import { GenericSection } from "@/app/components/dashboard/GenericSection";

import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "@/app/api/services/accountingService";

import { getClients } from "@/app/api/services/clientService";

const CATEGORY_OPTIONS = {
  Income: [
    "Professional Fees",
    "Consultancy",
    "GST Refund",
    "Audit Fees",
    "Other Income",
  ],
  Expense: [
    "Office Rent",
    "Salary",
    "Electricity",
    "Software Subscription",
    "Travel",
    "Other Expense",
  ],
};

export const AccountingSection = () => {
  const [transactions, setTransactions] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================================================
  // LOAD ACCOUNTING + CLIENT DATA
  // =========================================================

  const loadData = useCallback(async () => {
    try {
      setLoading(true);

      const [transactionData, clientData] = await Promise.all([
        getTransactions(),
        getClients(),
      ]);

      setTransactions(transactionData || []);
      setClients(clientData || []);
    } catch (error) {
      console.error("Failed to load accounting data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // =========================================================
  // ADD TRANSACTION
  // =========================================================

  const handleAdd = async (transactionData) => {
    try {
      const newTransaction =
        await createTransaction(transactionData);

      setTransactions((prev) => [
        newTransaction,
        ...prev,
      ]);

      return newTransaction;
    } catch (error) {
      console.error(
        "Failed to create transaction:",
        error
      );

      throw error;
    }
  };

  // =========================================================
  // UPDATE TRANSACTION
  // =========================================================

  const handleUpdate = async (id, transactionData) => {
    try {
      const updatedTransaction =
        await updateTransaction(
          id,
          transactionData
        );

      setTransactions((prev) =>
        prev.map((transaction) =>
          transaction._id === id
            ? updatedTransaction
            : transaction
        )
      );

      return updatedTransaction;
    } catch (error) {
      console.error(
        "Failed to update transaction:",
        error
      );

      throw error;
    }
  };

  // =========================================================
  // DELETE TRANSACTION
  // =========================================================

  const handleDelete = async (id) => {
    try {
      await deleteTransaction(id);

      setTransactions((prev) =>
        prev.filter(
          (transaction) => transaction._id !== id
        )
      );
    } catch (error) {
      console.error(
        "Failed to delete transaction:",
        error
      );

      throw error;
    }
  };

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  // =========================================================
  // ACCOUNTING SECTION
  // =========================================================

  return (
    <GenericSection
      title="Accounting"
      addLabel="+ Add Transaction"

      // Database se loaded transactions
      data={transactions}

      // Database CRUD
      onAdd={handleAdd}
      onUpdate={handleUpdate}
      onDelete={handleDelete}

      // Client Import
      enableClientImport={true}
      clients={clients}

      // =====================================================
      // SEARCH
      // =====================================================

      searchKeys={[
        "clientName",
        "description",
        "category",
        "type",
        "voucherType",
      ]}

      // =====================================================
      // FIELD CHANGE
      // =====================================================

      onFieldChange={(fieldName, value, formData) => {
        const updated = {
          ...formData,
          [fieldName]: value,
        };

        // Income / Expense change hone par
        // category automatically change hogi
        if (fieldName === "type") {
          updated.category =
            value === "Income"
              ? CATEGORY_OPTIONS.Income[0]
              : CATEGORY_OPTIONS.Expense[0];

          // Voucher type bhi sensible default
          updated.voucherType =
            value === "Income"
              ? "Receipt"
              : "Payment";
        }

        return updated;
      }}

      // =====================================================
      // DYNAMIC CATEGORY OPTIONS
      // =====================================================

      dynamicOptions={(fieldName, formData, field) => {
        if (fieldName === "category") {
          const options =
            CATEGORY_OPTIONS[
              formData.type
            ] || CATEGORY_OPTIONS.Income;

          return options.map((item) => ({
            label: item,
            value: item,
          }));
        }

        return field.options || [];
      }}

      // =====================================================
      // TABLE
      // =====================================================

      columns={[
        {
          key: "clientName",
          label: "Client",
        },
        {
          key: "date",
          label: "Date",
        },
        {
          key: "description",
          label: "Description",
        },
        {
          key: "category",
          label: "Category",
        },
        {
          key: "type",
          label: "Type",
        },
        {
          key: "amount",
          label: "Amount",
        },
      ]}

      // =====================================================
      // FORM
      // =====================================================

      fields={[
        // MongoDB Client ObjectId
        {
          name: "clientId",
          type: "hidden",
        },

        // Client import ke baad auto-fill
        {
          name: "clientName",
          label: "Client",
          type: "text",
          placeholder: "Click 'Import Client' to select",
          readOnly: true,
          required: true,
        },

        // Income / Expense
        {
          name: "type",
          label: "Type",
          type: "select",
          options: [
            {
              label: "Income",
              value: "Income",
            },
            {
              label: "Expense",
              value: "Expense",
            },
          ],
          required: true,
        },

        // Dynamic category
        {
          name: "category",
          label: "Category",
          type: "select",
          options: [],
          required: true,
        },

        // Voucher
        {
          name: "voucherType",
          label: "Voucher Type",
          type: "select",
          options: [
            {
              label: "Receipt",
              value: "Receipt",
            },
            {
              label: "Payment",
              value: "Payment",
            },
            {
              label: "Journal",
              value: "Journal",
            },
            {
              label: "Contra",
              value: "Contra",
            },
            {
              label: "Sales",
              value: "Sales",
            },
            {
              label: "Purchase",
              value: "Purchase",
            },
          ],
          required: true,
        },

        // Payment Mode
        {
          name: "paymentMode",
          label: "Payment Mode",
          type: "select",
          options: [
            {
              label: "Cash",
              value: "Cash",
            },
            {
              label: "Bank",
              value: "Bank",
            },
            {
              label: "UPI",
              value: "UPI",
            },
            {
              label: "Cheque",
              value: "Cheque",
            },
          ],
          required: true,
        },

        // Description
        {
          name: "description",
          label: "Description",
          type: "text",
          required: true,
        },

        // Amount
        {
          name: "amount",
          label: "Amount",
          type: "number",
          required: true,
        },

        // Date
        {
          name: "date",
          label: "Date",
          type: "date",
          required: true,
        },
      ]}
    />
  );
};