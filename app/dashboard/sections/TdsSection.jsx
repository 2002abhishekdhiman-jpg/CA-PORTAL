"use client";

import React, {
  useCallback,
  useEffect,
  useState,
} from "react";

import { GenericSection } from "@/app/components/dashboard/GenericSection";

import {
  getTDSRecords,
  createTDSRecord,
  updateTDSRecord,
  deleteTDSRecord,
} from "@/app/api/services/tdsService";

import { getClients } from "@/app/api/services/clientService";

const STATUS_OPTIONS = [
  { label: "Pending", value: "Pending" },
  { label: "In Progress", value: "In Progress" },
  { label: "Filed", value: "Filed" },
];

export const TdsSection = () => {
  const [tdsRecords, setTdsRecords] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTDSData = useCallback(async () => {
    try {
      setLoading(true);

      const [tdsData, clientData] = await Promise.all([
        getTDSRecords(),
        getClients(),
      ]);

      setTdsRecords(tdsData);
      setClients(clientData);
    } catch (error) {
      console.error("Failed to load TDS data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTDSData();
  }, [loadTDSData]);

  const handleAddTDS = async (data) => {
    const created = await createTDSRecord(data);

    setTdsRecords((prev) => [
      created,
      ...prev,
    ]);

    return created;
  };

  const handleUpdateTDS = async (id, data) => {
    const updated = await updateTDSRecord(id, data);

    setTdsRecords((prev) =>
      prev.map((item) =>
        item._id === id ? updated : item
      )
    );

    return updated;
  };

  const handleDeleteTDS = async (id) => {
    await deleteTDSRecord(id);

    setTdsRecords((prev) =>
      prev.filter((item) => item._id !== id)
    );
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        Loading TDS data...
      </div>
    );
  }

  return (
    <GenericSection
      title="TDS Returns"
      addLabel="+ Add TDS Return"

      data={tdsRecords}

      onAdd={handleAddTDS}
      onUpdate={handleUpdateTDS}
      onDelete={handleDeleteTDS}

      searchKeys={[
        "clientName",
        "tan",
        "pan",
        "section",
      ]}

      statusOptions={STATUS_OPTIONS}

      confirmDeleteLabel="this TDS record"

      enableClientImport={true}

      clients={clients}

      importDefaults={{
        clientId: "",
        clientName: "",
        pan: "",
        tan: "",
        section: "",
        quarter: "",
        dueDate: "",
        status: "Pending",
      }}

      columns={[
        { key: "clientName", label: "Client" },
        { key: "tan", label: "TAN" },
        { key: "section", label: "Section" },
        { key: "quarter", label: "Quarter" },
        { key: "dueDate", label: "Due Date" },
        { key: "status", label: "Status" },
      ]}

      fields={[
        {
          name: "clientId",
          type: "hidden",
        },

        {
          name: "clientName",
          label: "Client Name",
          type: "text",
          placeholder: "Import client first",
          required: true,
          readOnly: true,
        },

        {
          name: "tan",
          label: "TAN",
          type: "text",
          placeholder: "Import client first",
          required: true,
          readOnly: true,
        },

        {
          name: "pan",
          label: "PAN",
          type: "text",
          placeholder: "Import client first",
          readOnly: true,
        },

        {
          name: "section",
          label: "TDS Section",
          placeholder: "194C",
          required: true,
        },

        {
          name: "quarter",
          label: "Quarter",
          placeholder: "Q1 2024-25",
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