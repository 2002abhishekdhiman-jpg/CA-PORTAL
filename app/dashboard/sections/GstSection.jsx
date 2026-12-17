import React, { useEffect, useState } from "react";
import { GenericSection } from "@/app/components/dashboard/GenericSection";
import { getClients } from "@/app/api/services/clientService";
import {
  getGSTReturns,
  createGSTReturn,
  updateGSTReturn,
  deleteGSTReturn,
} from "@/app/api/services/gstReturnService";

const STATUS_OPTIONS = [
  { label: "Draft", value: "Draft" },
  { label: "Ready", value: "Ready" },
  { label: "Filed", value: "Filed" },
  { label: "Acknowledged", value: "Acknowledged" },
];

export const GstSection = () => {

  const [clients, setClients] = useState([]);
  const [gstReturns, setGstReturns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGSTData();
  }, []);

  const loadGSTData = async () => {
    try {
      setLoading(true);

      const [clientsData, gstData] = await Promise.all([
        getClients(),
        getGSTReturns(),
      ]);

      setClients(clientsData || []);
      setGstReturns(gstData || []);
    } catch (error) {
      console.error("Failed to load GST data:", error);
    } finally {
      setLoading(false);
    }
  };

  const addGSTReturn = async (data) => {
    try {
      const newGSTReturn = await createGSTReturn(data);

      setGstReturns((prev) => [
        newGSTReturn,
        ...prev,
      ]);

      return newGSTReturn;
    } catch (error) {
      console.error("Failed to create GST return:", error);
      throw error;
    }
  };

  const updateGSTReturn = async (id, data) => {
    try {
      const updatedGSTReturn = await updateGSTReturn(id, data);

      setGstReturns((prev) =>
        prev.map((item) =>
          item._id === id
            ? updatedGSTReturn
            : item
        )
      );

      return updatedGSTReturn;
    } catch (error) {
      console.error("Failed to update GST return:", error);
      throw error;
    }
  };

  const deleteGSTReturn = async (id) => {
    try {
      await deleteGSTReturn(id);

      setGstReturns((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error("Failed to delete GST return:", error);
      throw error;
    }
  };

  return (
    <>
      <GenericSection
        title="GST Returns"
        addLabel="+ Add GST Return"
        data={gstReturns}
        onAdd={addGSTReturn}
        onUpdate={updateGSTReturn}
        onDelete={deleteGSTReturn}
        searchKeys={[
          "clientName",
          "gstin",
          "pan",
          "returnType",
          "financialYear",
          "returnPeriod",
        ]}
        statusOptions={STATUS_OPTIONS}
        confirmDeleteLabel="this GST return"
        enableClientImport={true}
        clients={clients}
        importDefaults={{
          clientId: "",
          clientName: "",
          gstin: "",
          pan: "",
          returnType: "GSTR-3B",
          financialYear: "",
          returnPeriod: "",
          dueDate: "",
          status: "Draft",
        }}
        columns={[
          { key: "clientName", label: "Client" },
          { key: "gstin", label: "GSTIN" },
          { key: "returnType", label: "Return Type" },
          { key: "financialYear", label: "FY" },
          { key: "returnPeriod", label: "Return Period" },
          { key: "status", label: "Status" },
          { key: "sgst", label: "SGST" }
        ]}
        fields={[
          // Hidden field (database ke liye)
          {
            name: "clientId",
            type: "hidden",
          },

          // Auto fill after Import Client
          {
            name: "clientName",
            label: "Client Name",
            type: "text",
            placeholder: "Click 'Import Client' button",
            readOnly: true,
            required: true,
          },
          {
            name: "pan",
            label: "PAN",
            type: "text",
            placeholder: "Auto filled after client selection",
            readOnly: true,
            required: true,
          },

          // Auto fill after Import Client
          {
            name: "gstin",
            label: "GSTIN",
            type: "text",
            placeholder: "Auto filled after client selection",
            readOnly: true,
            required: true,
          },

          {
            name: "returnType",
            label: "Return Type",
            type: "select",
            options: [
              { label: "GSTR-1", value: "GSTR-1" },
              { label: "GSTR-3B", value: "GSTR-3B" },
              { label: "GSTR-4", value: "GSTR-4" },
              { label: "GSTR-9", value: "GSTR-9" },
              { label: "CMP-08", value: "CMP-08" },
            ],
            required: true,
          },

          {
            name: "financialYear",
            label: "Financial Year",
            type: "select",
            options: [
              { label: "2025-26", value: "2025-26" },
              { label: "2026-27", value: "2026-27" },
              { label: "2027-28", value: "2027-28" },
            ],
            required: true,
          },

          {
            name: "returnPeriod",
            label: "Return Period",
            type: "select",
            options: [
              { label: "April", value: "April" },
              { label: "May", value: "May" },
              { label: "June", value: "June" },
              { label: "July", value: "July" },
              { label: "August", value: "August" },
              { label: "September", value: "September" },
              { label: "October", value: "October" },
              { label: "November", value: "November" },
              { label: "December", value: "December" },
              { label: "January", value: "January" },
              { label: "February", value: "February" },
              { label: "March", value: "March" },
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
            required: true,
          },
          {
            name: "taxableValue",
            label: "Taxable Value",
            type: "number"
          },
          {
            name: "cgst",
            label: "CGST",
            type: "number",
            readOnly: true
          },
          {
            name: "sgst",
            label: "SGST",
            type: "number",
            readOnly: true
          },
          {
            name: "igst",
            label: "IGST",
            type: "number",
            readOnly: true
          },
          {
            name: "totalTax",
            label: "Total Tax",
            type: "number",
            readOnly: true
          },

          {
            name: "cess",
            label: "CESS",
            type: "number"
          },

          {
            name: "lateFee",
            label: "Late Fee",
            type: "number"
          },

          {
            name: "remarks",
            label: "Remarks",
            type: "textarea",
            fullWidth: true
          }
        ]}
      />
    </>
  );
};
