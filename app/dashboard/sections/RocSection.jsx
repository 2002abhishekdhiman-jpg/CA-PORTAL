"use client";

import React, { useCallback, useEffect, useState } from "react";

import { GenericSection } from "@/app/components/dashboard/GenericSection";

import {
  getROCRecords,
  createROCRecord,
  updateROCRecord,
  deleteROCRecord,
} from "@/app/api/services/rocService";

import { getClients } from "@/app/api/services/clientService";

const STATUS_OPTIONS = [
  { label: "Pending", value: "Pending" },
  { label: "In Progress", value: "In Progress" },
  { label: "Filed", value: "Filed" },
];

export const RocSection = () => {
  const [rocRecords, setRocRecords] = useState([]);
  const [clients, setClients] = useState([]);

  const [loading, setLoading] = useState(true);

  // =========================================================
  // LOAD ROC + CLIENTS FROM DATABASE
  // =========================================================

  const loadData = useCallback(async () => {
    try {
      setLoading(true);

      const [rocData, clientData] = await Promise.all([
        getROCRecords(),
        getClients(),
      ]);

      setRocRecords(rocData || []);
      setClients(clientData || []);
    } catch (error) {
      console.error("Failed to load ROC data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // =========================================================
  // ADD ROC
  // =========================================================

  const handleAdd = async (rocData) => {
    try {
      const newRecord = await createROCRecord(rocData);

      setRocRecords((prev) => [newRecord, ...prev]);

      return newRecord;
    } catch (error) {
      console.error("Failed to create ROC record:", error);
      throw error;
    }
  };

  // =========================================================
  // UPDATE ROC
  // =========================================================

  const handleUpdate = async (id, rocData) => {
    try {
      const updatedRecord = await updateROCRecord(id, rocData);

      setRocRecords((prev) =>
        prev.map((record) =>
          record._id === id ? updatedRecord : record
        )
      );

      return updatedRecord;
    } catch (error) {
      console.error("Failed to update ROC record:", error);
      throw error;
    }
  };

  // =========================================================
  // DELETE ROC
  // =========================================================

  const handleDelete = async (id) => {
    try {
      await deleteROCRecord(id);

      setRocRecords((prev) =>
        prev.filter((record) => record._id !== id)
      );
    } catch (error) {
      console.error("Failed to delete ROC record:", error);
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
  // ROC SECTION
  // =========================================================

  return (
    <GenericSection
      title="ROC Filings"
      addLabel="+ Add ROC Filing"

      data={rocRecords}

      onAdd={handleAdd}
      onUpdate={handleUpdate}
      onDelete={handleDelete}

      enableClientImport={true}
      clients={clients}

      searchKeys={[
        "clientName",
        "businessName",
        "formType",
        "financialYear",
      ]}

      statusOptions={STATUS_OPTIONS}

      confirmDeleteLabel="this ROC filing"

      // =====================================================
      // IMPORT CLIENT DEFAULTS
      // =====================================================

      importDefaults={{
        clientId: "",
        clientName: "",
        businessName: "",
        formType: "",
        financialYear: "",
        dueDate: "",
        status: "Pending",
      }}

      // =====================================================
      // TABLE COLUMNS
      // =====================================================

      columns={[
        {
          key: "clientName",
          label: "Client",
        },
        {
          key: "formType",
          label: "Form Type",
        },
        {
          key: "financialYear",
          label: "Financial Year",
        },
        {
          key: "dueDate",
          label: "Due Date",
        },
        {
          key: "status",
          label: "Status",
        },
      ]}

      // =====================================================
      // FORM FIELDS
      // =====================================================

      fields={[
        // Database me Client ObjectId save hoga
        {
          name: "clientId",
          type: "hidden",
        },

        // Client Import se auto-fill
        {
          name: "clientName",
          label: "Client Name",
          type: "text",
          placeholder: "Click 'Import Client' to select",
          required: true,
          readOnly: true,
        },

        // Client Import se auto-fill
        {
          name: "businessName",
          label: "Company Name",
          type: "text",
          placeholder: "Import client first",
          required: true,
          readOnly: true,
        },

        {
          name: "formType",
          label: "Form Type",
          type: "select",
          options: [
            {
              label: "AOC-4",
              value: "AOC-4",
            },
            {
              label: "MGT-7",
              value: "MGT-7",
            },
            {
              label: "MGT-7A",
              value: "MGT-7A",
            },
            {
              label: "DIR-3 KYC",
              value: "DIR-3 KYC",
            },
            {
              label: "Other",
              value: "Other",
            },
          ],
          required: true,
        },

        {
          name: "financialYear",
          label: "Financial Year",
          type: "select",
          options: [
            {
              label: "2024-25",
              value: "2024-25",
            },
            {
              label: "2025-26",
              value: "2025-26",
            },
            {
              label: "2026-27",
              value: "2026-27",
            },
            {
              label: "2027-28",
              value: "2027-28",
            },
          ],
          required: true,
        },

        {
          name: "dueDate",
          label: "Due Date",
          type: "date",
          required: true,
        },

        {
          name: "status",
          label: "Status",
          type: "select",
          options: STATUS_OPTIONS,
        },
      ]}
    />
  );
};