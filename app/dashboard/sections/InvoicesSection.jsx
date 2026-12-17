import React, { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { GenericSection } from "@/app/components/dashboard/GenericSection";
import InvoiceModal from "../../components/dashboard/invoice/InvoiceModal";
import InvoicePreview from "@/app/components/dashboard/invoice/InvoicePreview";
import {
  getInvoices,
  createInvoice,
  updateInvoice as updateInvoiceAPI,
  deleteInvoice as deleteInvoiceAPI,
} from "@/app/api/services/invoiceService";

import { getClients } from "@/app/api/services/clientService";
const STATUS_OPTIONS = [
  { label: "Pending", value: "Pending" },
  { label: "Paid", value: "Paid" },
  { label: "Overdue", value: "Overdue" },
];

export const InvoicesSection = () => {

  const [invoices, setInvoices] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadInvoiceData = async () => {
    try {
      setLoading(true);

      const [clientsData, invoicesData] = await Promise.all([
        getClients(),
        getInvoices(),
      ]);

      setClients(clientsData || []);
      setInvoices(invoicesData || []);
    } catch (error) {
      console.error("Failed to load invoice data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInvoiceData();
  }, []);


  const addInvoice = async (data) => {
    try {
      const invoiceData = {
        ...data,

        invoiceNumber:
          data.invoiceNumber ||
          `INV-${Date.now()}`,

        subtotal: Number(
          data.subtotal ?? data.amount ?? 0
        ),

        total: Number(
          data.total ??
          data.amount ??
          data.subtotal ??
          0
        ),
      };

      delete invoiceData.amount;

      const newInvoice = await createInvoice(invoiceData);

      setInvoices((prev) => [
        newInvoice,
        ...prev,
      ]);

      return newInvoice;
    } catch (error) {
      console.error(
        "Failed to create invoice:",
        error
      );

      throw error;
    }
  };

  const updateInvoice = async (id, data) => {
    try {
      const invoiceData = {
        ...data,
      };

      if (data.amount !== undefined) {
        invoiceData.subtotal = Number(data.amount);
        invoiceData.total = Number(data.amount);

        delete invoiceData.amount;
      }

      const updatedInvoice = await updateInvoiceAPI(
        id,
        invoiceData
      );

      setInvoices((prev) =>
        prev.map((item) =>
          item._id === id
            ? updatedInvoice
            : item
        )
      );

      return updatedInvoice;
    } catch (error) {
      console.error("Failed to update invoice:", error);
      throw error;
    }
  };

  const deleteInvoice = async (id) => {
    try {
      await deleteInvoiceAPI(id);

      setInvoices((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.error("Failed to delete invoice:", error);
      throw error;
    }
  };


  return (
    <GenericSection
      title="Invoices"
      addLabel="+ Create Invoice"
      data={invoices}
      onAdd={addInvoice}
      onUpdate={updateInvoice}
      onDelete={deleteInvoice}
      loading={loading}
      customModal={InvoiceModal}
      searchKeys={["clientName", "description"]}
      statusOptions={STATUS_OPTIONS}
      confirmDeleteLabel="this invoice"
      enableClientImport={true}
      clients={clients}
      customPreview={(invoice) => (
        <InvoicePreview invoice={invoice} />
      )}
      rowActions={(item) =>
        item.status !== "Paid" && (
          <button
            onClick={() => updateInvoice(item._id, { status: "Paid" })}
            className="p-2 hover:bg-green-100 dark:hover:bg-green-900/20 rounded-lg transition text-green-600"
            title="Mark as Paid"
          >
            <CheckCircle2 size={18} />
          </button>
        )
      }
      columns={[
        { key: "invoiceNumber", label: "Invoice #", },
        { key: "clientName", label: "Client" },
        { key: "description", label: "Description" },
        {
          key: "total",
          label: "Amount",
          render: (item) =>
            `₹${Number(item.total || 0).toLocaleString("en-IN")}`,
        },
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
          readOnly: true,
          required: true,
        },
        {
          name: "description",
          label: "Description",
          placeholder: "GST Q1 Filing",
          required: true,
        },
        {
          name: "amount",
          label: "Amount (₹)",
          type: "number",
          required: true,
        },
        {
          name: "issueDate",
          label: "Issue Date",
          type: "date",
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
