import React, { useEffect, useState } from "react";
import { GenericSection } from "@/app/components/dashboard/GenericSection";
import {
  getITRReturns,
  createITRReturn,
  updateITRReturn,
  deleteITRReturn,
} from "@/app/api/services/itrService";

import { getClients } from "@/app/api/services/clientService";

const STATUS_OPTIONS = [
  { label: "Not Filed", value: "Not Filed" },
  { label: "Pending", value: "Pending" },
  { label: "Filed", value: "Filed" },
];


export const IncomeTaxSection = () => {
  const [itrReturns, setItrReturns] = useState([]);
  const [clients, setClients] = useState([]);

  // ==========================================
  // LOAD ITR + CLIENT DATA FROM DATABASE
  // ==========================================

  useEffect(() => {
    const loadData = async () => {
      try {
        const [itrData, clientData] = await Promise.all([
          getITRReturns(),
          getClients(),
        ]);

        setItrReturns(itrData);
        setClients(clientData);
      } catch (error) {
        console.error("Failed to load Income Tax data:", error);
      }
    };

    loadData();
  }, []);

  // ==========================================
  // ADD ITR
  // ==========================================

  const handleAdd = async (data) => {
    try {
      const newITR = await createITRReturn(data);

      setItrReturns((prev) => [newITR, ...prev]);
    } catch (error) {
      console.error("Failed to create ITR:", error);
      alert(error.message);
    }
  };

  // ==========================================
  // UPDATE ITR
  // ==========================================

  const handleUpdate = async (id, data) => {
    try {
      const updatedITR = await updateITRReturn(id, data);

      setItrReturns((prev) =>
        prev.map((item) =>
          item._id === id ? updatedITR : item
        )
      );
    } catch (error) {
      console.error("Failed to update ITR:", error);
      alert(error.message);
    }
  };

  // ==========================================
  // DELETE ITR
  // ==========================================

  const handleDelete = async (id) => {
    try {
      await deleteITRReturn(id);

      setItrReturns((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error("Failed to delete ITR:", error);
      alert(error.message);
    }
  };

  return (
    <GenericSection
      title="Income Tax Returns"
      addLabel="+ Add ITR"

      data={itrReturns}

      onAdd={handleAdd}
      onUpdate={handleUpdate}
      onDelete={handleDelete}

      searchKeys={[
        "clientName",
        "pan",
        "assessmentYear",
      ]}

      statusOptions={STATUS_OPTIONS}

      confirmDeleteLabel="this ITR record"

      // ==========================================
      // CLIENT IMPORT
      // ==========================================

      enableClientImport={true}
      clients={clients}

      importDefaults={{
        clientId: "",
        clientName: "",
        pan: "",
        assessmentYear: "",
        dueDate: "",
        status: "Not Filed",
      }}

      // ==========================================
      // TABLE COLUMNS
      // ==========================================

      columns={[
        {
          key: "clientName",
          label: "Client",
        },
        {
          key: "pan",
          label: "PAN",
        },
        {
          key: "assessmentYear",
          label: "Assessment Year",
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

      // ==========================================
      // FORM FIELDS
      // ==========================================

      fields={[
        {
          name: "clientId",
          type: "hidden",
        },

        {
          name: "clientName",
          label: "Client Name",
          type: "text",
          placeholder: "Click 'Import Client' to select",
          required: true,
          readOnly: true,
        },

        {
          name: "pan",
          label: "PAN",
          type: "text",
          placeholder: "Import client first",
          required: true,
          readOnly: true,
        },

        {
          name: "assessmentYear",
          label: "Assessment Year",
          placeholder: "2024-25",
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
