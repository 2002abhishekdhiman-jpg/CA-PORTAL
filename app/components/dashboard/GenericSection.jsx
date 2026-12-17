"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText } from "lucide-react";
import InvoiceModal from "./invoice/InvoiceModal";
import { generateInvoicePDF } from "@/app/components/dashboard/invoice/generateInvoicePDF";
import MeetingNotesModal from "@/app/components/dashboard/genericSection/meeting/MeetingNotesModal";
import MeetingMOMView from "@/app/components/dashboard/genericSection/meeting/MeetingMOMView";
import {
  Edit,
  Trash2,
  MoreVertical,
  Eye,
  Share2,
  Download,
  Printer,
  ChevronDown
} from "lucide-react";
import { TableHeader } from "@/app/components/dashboard/TableHeader";
import { Modal } from "@/app/components/dashboard/Modal";
import GSTReturnModal from "./genericSection/GSTReturnModal";
import IncomeTaxModal from "./genericSection/IncomeTaxModal";
import TDSReturnModal from "./genericSection/TDSReturnModal";
import ROCReturnModal from "./genericSection/ROCReturnModal";
import { generateMOMPDF } from "../../components/dashboard/genericSection/meeting/generateMOMPDF";
import { STATUS_STYLES, MEETING_TYPE_STYLES, PRIORITY_STYLES } from "@/utils/statusStyles";
import { escapeHTML } from "@/utils/htmlUtils";
import { emptyValueFor } from "@/utils/formUtils";
import { downloadJSON } from "@/utils/downloadUtils";
import { validateForm } from "@/utils/validationUtils";
import { searchByFields } from "@/utils/searchUtils";

// ---------------------------------------------------------------------------
// FIX #1: `generateNumber` was used in handleIncomeTaxFileReturn and
// handleFileTDSReturn but was never defined/imported anywhere in the file.
// This caused a ReferenceError (crash) whenever a user filed an Income Tax
// or TDS return. Added here as a local helper.
// ---------------------------------------------------------------------------
const generateNumber = (prefix) =>
  `${prefix}${Math.floor(1000000000 + Math.random() * 9000000000)}`;

export const GenericSection = ({
  title,
  // FIX #2: default values added for props that are iterated/spread
  // (data, columns, fields). Previously, if a parent forgot to pass one of
  // these (or passed null while data was still loading), `[...data]`,
  // `columns.map`, or `fields.reduce` would throw and crash the whole page.
  data = [],
  idKey = "_id",
  columns = [],
  fields = [],
  onAdd,
  onUpdate,
  onDelete,
  searchKeys = [],
  statusOptions,
  addLabel = "+ Add New",
  rowActions,
  confirmDeleteLabel = "this record",
  enableClientImport = false,
  clients = [],
  onFieldChange,
  dynamicOptions,
  customModal,
  customFilters,
  customFilterFunction,
  customPreview,
  onClientImport,
  importDefaults
}) => {

  const getItemId = (item) => item?._id ?? item?.id;
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [clientSearch, setClientSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [previewItem, setPreviewItem] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [gstReturnItem, setGstReturnItem] = useState(null);

  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [gstStep, setGstStep] = useState(1);
  const [isGSTReturnOpen, setIsGSTReturnOpen] = useState(false);
  const [incomeTaxItem, setIncomeTaxItem] = useState(null);
  const [taxStep, setTaxStep] = useState(1);
  const [isIncomeTaxOpen, setIsIncomeTaxOpen] = useState(false);
  const [tdsItem, setTdsItem] = useState(null);
  const [tdsStep, setTdsStep] = useState(1);
  const [isTDSOpen, setIsTDSOpen] = useState(false);
  const [isROCOpen, setIsROCOpen] = useState(false);
  const [rocStep, setRocStep] = useState(1);
  const [rocItem, setRocItem] = useState(null);
  const [successTitle, setSuccessTitle] = useState("");
  const [successNumber, setSuccessNumber] = useState("");
  const [successLabel, setSuccessLabel] = useState("");
  const [meetingNotesItem, setMeetingNotesItem] = useState(null);
  const [isMeetingNotesOpen, setIsMeetingNotesOpen] = useState(false);
  const [viewMOMItem, setViewMOMItem] = useState(null);
  const [isViewMOMOpen, setIsViewMOMOpen] = useState(false);
  const CustomModal = customModal;

  const menuRef = useRef(null);

  const buildDefaultForm = () =>
    fields.reduce((acc, f) => {
      if (f.type === "select") {
        acc[f.name] = f.options?.[0]?.value || "";
      } else {
        acc[f.name] = emptyValueFor(f.type);
      }

      return acc;
    }, {});

  const [formData, setFormData] = useState(buildDefaultForm);

  const filteredClients = useMemo(() => {
    return searchByFields(
      clients,
      clientSearch,
      [
        "name",
        "businessName",
        "email",
        "phone",
        "pan",
        "gstin",
        "state",
      ]
    );
  }, [clients, clientSearch]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenuId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const filtered = useMemo(() => {
    let result = [...data];
    // Search
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      result = result.filter((item) =>
        searchKeys.some((key) =>
          String(item[key] ?? "")
            .toLowerCase()
            .includes(q)
        )
      );
    }
    // Status Filter
    if (statusOptions && filterStatus !== "All") {
      result = result.filter(
        item => item.status === filterStatus
      );
    }
    // Custom Section Filter
    if (customFilterFunction) {
      result = result.filter(
        customFilterFunction
      );
    }
    return result;


  }, [
    data,
    searchTerm,
    filterStatus,
    statusOptions,
    customFilterFunction
  ]);

  const resetForm = () => {
    setFormData(buildDefaultForm());
    setEditingItem(null);
  };



  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm(formData, fields)) return;

    if (title === "Meetings") {

      if (formData.startTime >= formData.endTime) {
        alert("End Time must be after Start Time.");
        return;
      }

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const meetingDate = new Date(formData.date);

      if (!editingItem && meetingDate < today) {
        alert("Meeting date cannot be in the past.");
        return;
      }

    }

    if (editingItem) {
      onUpdate(editingItem[idKey], formData);
    } else {
      onAdd(formData);
    }

    resetForm();
    setIsModalOpen(false);
  };

  const calculateTax = () => {

    const grossIncome = Number(incomeTaxItem?.grossIncome || 0);
    const otherIncome = Number(incomeTaxItem?.otherIncome || 0);
    const deductions = Number(incomeTaxItem?.deductions || 0);
    const taxableIncome =
      grossIncome + otherIncome - deductions;
    const incomeTax =
      taxableIncome > 400000
        ? taxableIncome * 0.1
        : 0;
    const cess = incomeTax * 0.04;
    const totalTax = incomeTax + cess;
    setIncomeTaxItem(prev => ({
      ...prev,
      taxableIncome,
      incomeTax,
      cess,
      totalTax,
      calculated: true
    }));

  };

  const calculateROCFee = (item) => {

    let filingFee = 0;
    let additionalFee = 0;

    if (item.authorizedCapital <= 100000) {
      filingFee = 300;
    }
    else if (item.authorizedCapital <= 1000000) {
      filingFee = 600;
    }
    else {
      filingFee = 1000;
    }


    const totalFee = filingFee + additionalFee;


    setRocItem({
      ...item,
      filingFee,
      additionalFee,
      totalFee
    });
  };

  const handleGenerateROCJSON = () => {

    const jsonData = JSON.stringify(
      rocItem,
      null,
      2
    );

    const blob = new Blob(
      [jsonData],
      { type: "application/json" }
    );


    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "ROC_Return.json";

    link.click();

    URL.revokeObjectURL(url);
  };

  const handleFileROCReturn = () => {

    const filingNumber =
      "ROC" + Math.floor(1000000000 + Math.random() * 9000000000);

    const updatedROC = {
      ...rocItem,

      status: "Filed",

      filingNumber,

      filingDate: new Date()
        .toISOString()
        .slice(0, 10),
    };

    const recordId = getItemId(updatedROC);

    if (recordId) {
      onUpdate(recordId, updatedROC);
    } else {
      onAdd(updatedROC);
    }

    setSuccessTitle("ROC Filing Completed");

    setSuccessLabel("ROC Filing Number");

    setSuccessNumber(filingNumber);

    setIsSuccessOpen(true);

    setIsROCOpen(false);

    setRocStep(1);
  };

  const handleGenerateIncomeTaxJSON = () => {
    const json = JSON.stringify(incomeTaxItem, null, 2);

    const blob = new Blob([json], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = `${incomeTaxItem.clientName}-IncomeTax-Return.json`;

    a.click();

    URL.revokeObjectURL(url);
  };

  const handleIncomeTaxFileReturn = () => {

    const arn = generateNumber("ITR");
    const updatedItem = {
      ...incomeTaxItem,
      status: "Filed",
      filingNumber: arn,
      filingDate: new Date().toISOString().slice(0, 10),
    };
    const recordId = getItemId(updatedItem);

    if (recordId) {
      onUpdate(recordId, updatedItem);
    } else {
      onAdd(updatedItem);
    }
    setSuccessTitle("Income Tax Return Filed Successfully");
    setSuccessLabel("Acknowledgement Number");
    setSuccessNumber(arn);
    setIsSuccessOpen(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    const next = {};
    fields.forEach((f) => {
      next[f.name] = item[f.name] ?? emptyValueFor(f.type);
    });
    setFormData(next);
    setIsModalOpen(true);
  };


  const handleImportClient = (client) => {

    // GST
    if (title === "GST Returns") {

      const gstData = {
        clientId: client._id,
        clientName: client.name,
        gstin: client.gstin,
        pan: client.pan,
        legalName: client.legalName || "",
        tradeName: client.tradeName || "",
        state: client.state || "",
        address: client.address || "",
        mobile: client.mobile || "",
        email: client.email || "",
        returnType: "GSTR-3B",
        financialYear: "",
        returnPeriod: "",
        taxableValue: "",
        cgst: 0,
        sgst: 0,
        igst: 0,
        cess: 0,
        lateFee: 0,
        status: "Draft"
      };
      // Modal ke liye state
      setGstReturnItem(gstData);

      setGstStep(1);
      setIsGSTReturnOpen(true);
      setIsImportModalOpen(false);
      setClientSearch("");

      return;
    }

    // Income Tax
    if (title === "Income Tax Returns") {

      const taxData = {
        clientId: client._id,
        clientName: client.name,
        pan: client.pan,

        assessmentYear: "",
        financialYear: "",
        itrType: "ITR-1",

        grossIncome: 0,
        otherIncome: 0,
        deductions: 0,
        tdsPaid: 0,

        taxableIncome: 0,
        incomeTax: 0,
        cess: 0,
        totalTax: 0,

        status: "Draft",
      };

      setIncomeTaxItem(taxData);

      setTaxStep(1);

      setIsIncomeTaxOpen(true);

      setIsImportModalOpen(false);

      setClientSearch("");

      return;
    }

    // TDS
    if (title === "TDS Returns") {

      const tdsData = {
        // Client Details
        clientId: client._id,
        clientName: client.name,
        pan: client.pan,
        tan: client.tan,

        // Contact Details
        deductorName: client.name || "",
        email: client.email || "",
        mobile: client.mobile || "",
        address: client.address || "",

        // Return Details
        financialYear: "",
        quarter: "",
        returnType: "26Q",
        dueDate: "",

        // Challan Details
        challanNo: "",
        bsrCode: "",
        challanDate: "",

        // Deduction Details
        section: "",
        deducteeName: "",
        deducteePAN: "",

        // Payment Details
        paymentAmount: 0,
        taxableAmount: 0,
        tdsRate: 10,
        tdsAmount: 0,

        // Filing Details
        acknowledgementNumber: "",
        filingDate: "",

        // Status
        status: "Draft",
      };

      setTdsItem(tdsData);

      setTdsStep(1);

      setIsTDSOpen(true);

      setIsImportModalOpen(false);

      setClientSearch("");

      return;
    }

    // ROC
    if (title === "ROC Filings") {

      const rocData = {
        clientId: client._id,
        clientName: client.name,

        businessName:
          client.businessName ||
          client.legalName ||
          client.name,

        cin: client.cin || "",
        pan: client.pan || "",

        formType: "AOC-4",
        financialYear: "",
        dueDate: "",

        companyType: "Private Limited",

        authorizedCapital: 0,
        paidUpCapital: 0,
        directors: 1,

        agmDate: "",
        registeredOffice:
          client.address || "",

        filingFee: 0,
        additionalFee: 0,
        totalFee: 0,

        status: "Pending",
      };

      setRocItem(rocData);

      setRocStep(1);

      setIsROCOpen(true);

      setIsImportModalOpen(false);

      setClientSearch("");

      return;
    }

    // Accounting
    if (title === "Accounting") {

      setFormData((prev) => ({
        ...prev,

        clientId: client._id,
        clientName: client.name,

        type: "Income",
        category:
          formData.type === "Income"
            ? "Professional Fees"
            : "Office Rent",

        voucherType: "Receipt",
        paymentMode: "Cash",

        date: new Date().toISOString().slice(0, 10),
      }));

      setIsImportModalOpen(false);
      setClientSearch("");

      // Add Transaction Modal open ho jayega
      setIsModalOpen(true);

      return;
    }

    // Invoices
    if (title === "Invoices") {

      setFormData({
        clientId: client._id,
        clientName: client.name,

        invoiceNumber: `INV-${Date.now()}`,
        invoiceDate: new Date().toISOString().slice(0, 10),
        issueDate: new Date().toISOString().slice(0, 10),
        dueDate: "",

        companyName: "CyberShoora CA",
        companyAddress: "",
        companyGST: "",
        companyPAN: "",

        clientAddress: client.address || "",
        clientGST: client.gstin || "",
        clientPAN: client.pan || "",

        items: [
          {
            description: "",
            quantity: 1,
            rate: 0,
            amount: 0,
          },
        ],

        amount: 0,
        gst: 18,
        discount: 0,

        placeOfSupply: client.state || "",
        paymentTerms: "15 Days",
        status: "Pending",
      });

      setEditingItem(null);

      setIsImportModalOpen(false);
      setClientSearch("");

      setIsModalOpen(true);

      return;
    }

    if (title === "Tasks") {
      setFormData({
        clientId: client._id,
        clientName: client.name,
        title: "",
        description: "",
        assignedTo: "",
        category: "",
        dueDate: "",
        priority: "Medium",
        status: "Not Started",
      });
      setEditingItem(null);
      setIsImportModalOpen(false);
      setClientSearch("");
      setIsModalOpen(true);
      return;
    }

    if (title === "Meetings") {
      setFormData({
        ...buildDefaultForm(),
        clientId: client._id,
        clientName: client.name,
        meetingType: "Online",
        priority: "Medium",
        reminder: "30 Minutes Before",
        duration: 30,
        status: "Scheduled",
        reminderSent: false,
      });
      setEditingItem(null);
      setIsImportModalOpen(false);
      setClientSearch("");
      setIsModalOpen(true);
      return;
    }

    // Default (Accounting ya future sections)
    setFormData((prev) => ({
      ...prev,
      clientId: client._id,
      clientName: client.name,
    }));

    setIsImportModalOpen(false);
    setClientSearch("");
  };

  const handleDelete = (id) => {
    if (confirm(`Are you sure you want to delete ${confirmDeleteLabel}?`)) {
      onDelete(id);
    }
  };

  const handlePreview = (item) => {
    setPreviewItem(item);
    setIsPreviewOpen(true);
    setOpenMenuId(null);
  };

  const handleShare = async (item) => {
    setOpenMenuId(null);

    const shareText = Object.entries(item)
      .map(([key, value]) => `${key}: ${value ?? "-"}`)
      .join("\n");

    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: shareText,
        });
      } catch (err) {
      }
    } else {
      await navigator.clipboard.writeText(shareText);
      alert("Details copied to clipboard.");
    }
  };
  const handleReturnGST = (item) => {
    setGstReturnItem(item);
    setGstStep(1);
    setIsGSTReturnOpen(true);
  };

  const handleReturnTDS = (item) => {
    setTdsItem(item);
    setTdsStep(1);
    setIsTDSOpen(true);
  };


  const handleGenerateTDSJSON = () => {
    const json = JSON.stringify(tdsItem, null, 2);

    const blob = new Blob([json], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = `${tdsItem.clientName}-TDS-Return.json`;

    a.click();

    URL.revokeObjectURL(url);
  };

  const handleFileTDSReturn = () => {

    const ack = generateNumber("TDS");

    const updatedItem = {
      ...tdsItem,
      status: "Filed",
      acknowledgementNumber: ack,
      filingDate: new Date().toISOString().slice(0, 10),
    };

    setTdsItem(updatedItem);
    if (updatedItem[idKey]) {
      onUpdate(updatedItem[idKey], updatedItem);
    } else {
      onAdd(updatedItem);
    }
    setSuccessTitle("TDS Return Filed Successfully");
    setSuccessLabel("Acknowledgement Number");
    setSuccessNumber(ack);
    setIsSuccessOpen(true);
  };


  const handleFileReturn = () => {

    const arn = generateNumber("ARN");

    const updatedItem = {
      ...gstReturnItem,
      status: "Filed",
      filingNumber: arn,
      filingDate: new Date().toISOString().slice(0, 10),
    };

    setGstReturnItem(updatedItem);

    if (updatedItem[idKey]) {
      onUpdate(updatedItem[idKey], updatedItem);
    } else {
      onAdd(updatedItem);
    }

    setSuccessTitle("GST Return Filed Successfully");
    setSuccessLabel("ARN Number");
    setSuccessNumber(arn);
    setIsSuccessOpen(true);
  };

  const calculateGST = (taxableValue) => {
    const taxable = Number(taxableValue || 0);

    const cgst = taxable * 0.09;
    const sgst = taxable * 0.09;
    const igst = 0;
    const totalTax = cgst + sgst + igst;

    setGstReturnItem((prev) => ({
      ...prev,
      taxableValue: taxable,
      cgst,
      sgst,
      igst,
      totalTax,
    }));
  };

  const calculateTDS = () => {
    if (!tdsItem?.paymentAmount || !tdsItem?.tdsRate) {
      alert("Please enter Payment Amount and TDS Rate.");
      return;
    }

    const paymentAmount = Number(tdsItem.paymentAmount);
    const tdsRate = Number(tdsItem.tdsRate);

    const tdsAmount = (paymentAmount * tdsRate) / 100;

    setTdsItem((prev) => ({
      ...prev,
      tdsAmount,
    }));
  };
  const handleDownloadPDF = async (item) => {
    setOpenMenuId(null);
    try {
      const { jsPDF } = await import("jspdf");
      const { default: autoTable } = await import("jspdf-autotable");
      const doc = new jsPDF();
      // ===============================
      // PROFESSIONAL INVOICE PDF
      // ===============================
      if (title === "Invoices") {
        await generateInvoicePDF(item);
        return;
      }

      if (title === "Meetings") {

        await generateMOMPDF(item);

        return;

      }
      // ===============================
      // OTHER SECTIONS OLD PDF
      // ===============================
      doc.setFontSize(20);
      doc.text(title, 15, 20);
      let y = 35;
      Object.entries(item).forEach(([key, value]) => {
        doc.setFont("helvetica", "bold");
        doc.text(
          `${key}:`,
          15,
          y
        );
        doc.setFont("helvetica", "normal");
        doc.text(
          String(value ?? "-"),
          60,
          y
        );
        y += 10;
      });
      doc.save(
        `${title.replace(/\s+/g, "_")}.pdf`
      );
    } catch (e) {
      console.error(e);
      alert("Please install jspdf");
    }
  };
  const handlePrint = (item) => {
    setOpenMenuId(null);

    const win = window.open("", "_blank");

    if (!win) {
      alert("Popup blocked. Please allow popups to print.");
      return;
    }

    const rows = Object.entries(item)
      .map(
        ([k, v]) =>
          `<tr>
          <td style="padding:8px;font-weight:bold;border:1px solid #ddd;">
            ${escapeHTML(k)}
          </td>

          <td style="padding:8px;border:1px solid #ddd;">
            ${escapeHTML(v ?? "-")}
          </td>
        </tr>`
      )
      .join("");

    win.document.write(`
    <html>
      <head>
        <title>${escapeHTML(title)}</title>
      </head>

      <body style="font-family:Arial;padding:30px">

        <h2>${escapeHTML(title)}</h2>

        <table style="border-collapse:collapse;width:100%">
          ${rows}
        </table>

        <script>
          window.onload=function(){
            window.print();
            window.close();
          }
        </script>

      </body>
    </html>
  `);

    win.document.close();
  };

  const handleStartMeeting = (meeting) => {
    if (!meeting.meetingLink) {
      alert("Meeting link not available.");
      return;
    }

    window.open(meeting.meetingLink, "_blank");
  };

  const handleCopyMeetingLink = async (meeting) => {
    if (!meeting.meetingLink) {
      alert("Meeting link not available.");
      return;
    }

    await navigator.clipboard.writeText(meeting.meetingLink);

    alert("Meeting link copied.");
  };

  const handleMarkCompleted = (meeting) => {
    onUpdate(getItemId(meeting), {
      status: "Completed",
    });
  };

  const handleCancelMeeting = (meeting) => {
    onUpdate(getItemId(meeting), {
      status: "Cancelled",
    });
  };

  const handleDuplicateMeeting = (meeting) => {
    const copy = {
      ...meeting,

      title: `${meeting.title} (Copy)`,

      status: "Scheduled",
    };

    delete copy._id;
    delete copy.id;
    delete copy.createdAt;
    delete copy.updatedAt;

    onAdd(copy);
  };

  const previewFields = previewItem
    ? Object.entries(previewItem).filter(
      ([key]) =>
        !["_id", "id", "clientId", "createdAt", "updatedAt"].includes(key)
    )
    : [];
  const fieldsPerPage = 10;

  const pages = Array.from(
    { length: Math.ceil(previewFields.length / fieldsPerPage) },
    (_, index) =>
      previewFields.slice(
        index * fieldsPerPage,
        (index + 1) * fieldsPerPage
      )
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <TableHeader
        title={title}
        customFilters={customFilters}
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        onFilterChange={statusOptions ? setFilterStatus : undefined}
        filterOptions={
          statusOptions
            ? [{ label: "All Statuses", value: "All" }, ...statusOptions]
            : undefined
        }
        actionButtons={[
          {
            label: addLabel,
            onClick: () => {
              resetForm();
              setIsModalOpen(true);
            },
          },

          ...(enableClientImport
            ? [
              {
                label: "Import Client",
                variant: "secondary",
                onClick: () => {
                  setClientSearch("");
                  setIsImportModalOpen(true);
                },
              },
            ]
            : []),
        ]}
      />

      <div className="bg-white dark:bg-black rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="w-full overflow-x-auto h-[70vh]">
          <table className="w-max min-w-full whitespace-nowrap">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-700 border-b border-slate-200 dark:border-slate-600">
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="px-6 py-3 text-left text-xs font-semibold uppercase text-slate-600 dark:text-slate-300"
                  >
                    {column.label}
                  </th>
                ))}

                <th className="px-6 py-3 text-left text-xs font-semibold uppercase text-slate-600 dark:text-slate-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((item, rowIndex) => {
                  // FIX #3: fallback key. If `idKey` doesn't exist on this
                  // data shape (e.g. Mongo docs use `_id` but idKey="id" was
                  // passed), item[idKey] is undefined for every row, which
                  // makes React see duplicate/undefined keys and throw the
                  // "unique key" warning. rowIndex guarantees uniqueness as
                  // a safety net — but you should still fix `idKey` on the
                  // caller so edit/delete/menu actions target the right row.
                  const rowKey = getItemId(item) ?? `row-${rowIndex}`;
                  return (
                    <motion.tr
                      key={rowKey}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/60 transition">
                      {/* Name */}
                      {columns.map((column) => (
                        <td key={column.key} className="px-6 py-4 text-slate-700 dark:text-slate-200">
                          {(() => {
                            if (column.key === "status") {
                              let displayStatus = item.status;
                              if (title === "Meetings" && item.status === "Scheduled") {
                                const now = new Date();
                                const meetingStart = new Date(`${item.date}T${item.startTime}`);
                                const meetingEnd = new Date(`${item.date}T${item.endTime}`);
                                const diff =
                                  (meetingStart.getTime() - now.getTime()) / 60000;
                                const today =
                                  now.toISOString().slice(0, 10);
                                const tomorrow =
                                  new Date(
                                    now.getTime() + 86400000
                                  ).toISOString().slice(0, 10);
                                if (now >= meetingStart && now <= meetingEnd) {
                                  displayStatus = "Live Now";
                                }
                                else if (diff <= 15 && diff > 0) {
                                  displayStatus = "Starts Soon";
                                }
                                else if (item.date === today) {
                                  displayStatus = "Today";
                                }
                                else if (item.date === tomorrow) {
                                  displayStatus = "Tomorrow";
                                }
                                else if (now > meetingEnd) {
                                  displayStatus = "Ended";
                                }
                              }
                              return (
                                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[displayStatus] ||
                                  "bg-slate-100 text-slate-700"}`}>{displayStatus}</span>
                              );
                            }
                            return item[column.key] || "-";
                          })()}
                        </td>
                      ))}
                      {/* Status */}
                      {/* <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold
                      ${STATUS_STYLES[item.status] || `bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200`}`}>
                          {item.status}
                        </span>
                      </td> */}
                      {/* Actions */}
                      <td className="px-6 py-4 relative overflow-visible whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {rowActions && rowActions(item)}
                          {/* GST Return Button */}
                          {title === "GST Returns" && (
                            <button
                              onClick={() => handleReturnGST(item)}
                              className="flex items-center gap-2 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition" title="File GST Return">
                              <FileText size={16} />
                            </button>
                          )}
                          {/* Income Tax */}
                          {title === "Income Tax Returns" && (
                            <button
                              onClick={() => {
                                setIncomeTaxItem(item);
                                setTaxStep(1);
                                setIsIncomeTaxOpen(true);
                              }}
                              className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
                              <FileText size={16} />
                            </button>
                          )}

                          {/* TDS Return  */}
                          {title === "TDS Returns" && (
                            <button
                              onClick={() => handleReturnTDS(item)}
                              className="flex items-center gap-2 px-3 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition"
                              title="File TDS Return"
                            >
                              <FileText size={16} />
                            </button>
                          )}

                          {/* ROC  */}

                          {title === "ROC Filings" && (
                            <button
                              onClick={() => {
                                setRocItem(item);
                                setRocStep(1);
                                setIsROCOpen(true);
                              }}
                              className="flex items-center text-xs gap-2 px-3 py-2 bg-orange-600 hover:bg-green-700 text-white rounded-lg transition"
                            >
                              <FileText size={16} />
                            </button>
                          )}
                          {/* Edit Delete Dropdown */}
                          <div
                            className="relative"
                            ref={
                              openMenuId === `action-${rowKey}`
                                ? menuRef
                                : null
                            }
                          >
                            <button
                              onClick={() =>
                                setOpenMenuId(
                                  openMenuId === `action-${rowKey}`
                                    ? null
                                    : `action-${rowKey}`
                                )
                              }
                              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200">
                              <ChevronDown size={18} />
                            </button>
                            <AnimatePresence>
                              {
                                openMenuId === `action-${rowKey}` && (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                    className="absolute right-0 mt-2 w-40 bg-white dark:bg-black border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50">
                                    <button
                                      onClick={() => { handleEdit(item); setOpenMenuId(null); }}
                                      className="w-full flex items-center gap-2 px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700">
                                      <Edit size={16} />
                                      Edit
                                    </button>
                                    <button
                                      onClick={() => {
                                        handleDelete(getItemId(item));
                                        setOpenMenuId(null);
                                      }}
                                      className="w-full flex items-center gap-2 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30">
                                      <Trash2 size={16} />
                                      Delete
                                    </button>
                                  </motion.div>
                                )
                              }
                            </AnimatePresence>
                          </div>
                          {/* More Menu */}
                          <div
                            className="relative"
                            ref={openMenuId === rowKey ? menuRef : null}>
                            <button
                              onClick={() => setOpenMenuId(openMenuId === rowKey ? null : rowKey)}
                              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200">
                              <MoreVertical size={18} />
                            </button>
                            <AnimatePresence>
                              {
                                openMenuId === rowKey && (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-black border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50">
                                    {title === "Meetings" && (
                                      <>
                                        <button
                                          onClick={() => handleStartMeeting(item)}
                                          className="w-full flex items-center gap-2 px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                                        >
                                          ▶️ Start Meeting
                                        </button>

                                        <button
                                          onClick={() => handleCopyMeetingLink(item)}
                                          className="w-full flex items-center gap-2 px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                                        >
                                          📋 Copy Meeting Link
                                        </button>

                                        <button
                                          onClick={() => handleMarkCompleted(item)}
                                          className="w-full flex items-center gap-2 px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                                        >
                                          ✅ Mark Completed
                                        </button>

                                        <button
                                          onClick={() => handleCancelMeeting(item)}
                                          className="w-full flex items-center gap-2 px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                                        >
                                          ❌ Cancel Meeting
                                        </button>

                                        <button
                                          onClick={() => {
                                            setMeetingNotesItem(item);
                                            setIsMeetingNotesOpen(true);
                                            setOpenMenuId(null);
                                          }}
                                          className="w-full flex items-center gap-2 px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate dark:hover:bg-slate-700">
                                          📝 Add MOM
                                        </button>

                                        <button
                                          onClick={() => {
                                            setViewMOMItem(item);
                                            setIsViewMOMOpen(true);
                                            setOpenMenuId(null);
                                          }}
                                          className="w-full flex items-center gap-2 px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-700"
                                        >
                                          📄 View MOM
                                        </button>

                                        <button
                                          onClick={() => handleDuplicateMeeting(item)}
                                          className="w-full flex items-center gap-2 px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                                        >
                                          📄 Duplicate Meeting
                                        </button>

                                        <div className="border-t border-slate-200 dark:border-slate-700 my-1" />
                                      </>
                                    )}
                                    {[
                                      ["Preview", Eye, handlePreview],
                                      ["Share", Share2, handleShare],
                                      ["Download PDF", Download, handleDownloadPDF],
                                      ["Print", Printer, handlePrint],
                                    ].map(([label, Icon, action]) => (
                                      <button
                                        key={label}
                                        onClick={() => action(item)}
                                        className="w-full flex items-center gap-2 px-4 py-3 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700">
                                        <Icon size={16} />
                                        {label}
                                      </button>
                                    ))}
                                  </motion.div>
                                )
                              }
                            </AnimatePresence>
                          </div>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={columns.length + 1} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">No records found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Modal
        isOpen={isPreviewOpen}
        onClose={() => {
          setIsPreviewOpen(false);
          setPreviewItem(null);
        }}
        title=""
        maxWidth="6xl"
      >

        {previewItem && (
          <div className="bg-slate-200 dark:bg-black p-6 flex justify-center max-h-[85vh] overflow-y-auto">
            {
              customPreview ? customPreview(previewItem) : (
                <div className="w-full max-w-[850px] bg-white text-black shadow-2xl rounded-md p-10">

                  {/* Header */}
                  <div className="border-b pb-5 mb-8">
                    <h1 className="text-3xl font-bold text-center">
                      {title}
                    </h1>

                    <p className="text-center text-gray-500 mt-2">
                      Client Information Preview
                    </p>
                  </div>

                  {/* Body */}
                  <div className="space-y-10">
                    {pages.map((page, pageIndex) => (
                      <div
                        key={pageIndex}
                        className="w-full max-w-[850px] min-h-[1120px] bg-white text-black shadow-xl rounded-md p-10 mx-auto"
                      >
                        {/* Header */}
                        <div className="border-b-2 border-slate-300 pb-6 mb-8">
                          <div className="flex justify-between items-start">
                            <div>
                              <h1 className="text-3xl font-extrabold text-blue-700">
                                CyberShoora
                              </h1>

                              <p className="text-sm text-gray-500 mt-1">
                                CA Management System
                              </p>
                            </div>

                            <div className="text-right">
                              <h2 className="text-2xl font-bold text-slate-800">
                                {title}
                              </h2>

                              <p className="text-sm text-gray-500">
                                Document Preview
                              </p>

                              <p className="text-xs text-gray-400 mt-2">
                                Page {pageIndex + 1} of {pages.length}
                              </p>
                            </div>
                          </div>

                          <div className="mt-5 bg-slate-100 rounded-lg px-4 py-3 flex justify-between text-sm">
                            <div>
                              <span className="font-semibold">Generated:</span>{" "}
                              {new Date().toLocaleDateString()}
                            </div>

                            <div>
                              <span className="font-semibold">Status:</span> Preview Copy
                            </div>
                          </div>
                        </div>

                        {/* Body */}
                        <div className="grid grid-cols-2 gap-6">
                          {page.map(([key, value]) => (
                            <div
                              key={key}
                              className="border-b border-gray-300 pb-3"
                            >
                              <p className="text-xs uppercase text-gray-500 font-semibold">
                                {key.replace(/_/g, " ")}
                              </p>

                              <p className="mt-1 text-base">
                                {String(value || "-")}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Footer */}
                        <div className="border-t mt-12 pt-5 flex justify-between">
                          <div>
                            <p className="text-sm text-gray-500">Generated By</p>
                            <p className="font-semibold">CA Management System</p>
                          </div>

                          <div className="border-t-2 border-slate-300 mt-12 pt-5 flex justify-between items-center">
                            <div>
                              <p className="font-semibold text-slate-700">
                                CyberShoora
                              </p>

                              <p className="text-xs text-gray-500">
                                Confidential • For Internal Use Only
                              </p>
                            </div>

                            <div className="text-right">
                              <p className="text-sm font-medium text-gray-600">
                                Page {pageIndex + 1} / {pages.length}
                              </p>

                              <p className="text-xs text-gray-500">
                                Generated by CyberShoora CA Management System
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="border-t mt-12 pt-5 flex justify-between">

                    <div>
                      <p className="text-sm text-gray-500">
                        Generated By
                      </p>

                      <p className="font-semibold">
                        CA Management System
                      </p>
                    </div>

                    <div className="text-right">
                      <button
                        onClick={() => {
                          setIsPreviewOpen(false);
                          setPreviewItem(null);
                        }}
                        className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg"
                      >
                        Close
                      </button>
                    </div>

                  </div>

                </div>
              )
            }
            {/* A4 Page */}


          </div>
        )}
      </Modal>

      <GSTReturnModal
        isOpen={isGSTReturnOpen}
        onClose={() => {
          setIsGSTReturnOpen(false);
          setGstStep(1);
        }}
        gstStep={gstStep}
        setGstStep={setGstStep}
        gstReturnItem={gstReturnItem}
        setGstReturnItem={setGstReturnItem}
        handleGenerateJSON={() =>
          downloadJSON(
            gstReturnItem,
            `${gstReturnItem?.clientName || "GST"}-GST.json`
          )
        }
        handleFileReturn={handleFileReturn}
        calculateGST={calculateGST}
        onAdd={onAdd}
        onUpdate={onUpdate}
        idKey={idKey}
      />

      <MeetingMOMView
        isOpen={isViewMOMOpen}
        onClose={() => {
          setIsViewMOMOpen(false);
          setViewMOMItem(null);
        }}
        meeting={viewMOMItem}
      />

      <IncomeTaxModal
        isOpen={isIncomeTaxOpen}
        onClose={() => {
          setIsIncomeTaxOpen(false);
          setTaxStep(1);
        }}
        taxStep={taxStep}
        setTaxStep={setTaxStep}
        incomeTaxItem={incomeTaxItem}
        setIncomeTaxItem={setIncomeTaxItem}
        calculateTax={calculateTax}
        handleFileReturn={handleIncomeTaxFileReturn}
        handleGenerateJSON={() =>
          downloadJSON(
            incomeTaxItem,
            `${incomeTaxItem?.clientName || "IncomeTax"}-IncomeTax.json`
          )
        }
        onAdd={onAdd}
        onUpdate={onUpdate}
        idKey={idKey}
      />

      <TDSReturnModal
        isOpen={isTDSOpen}
        onClose={() => {
          setIsTDSOpen(false);
          setTdsStep(1);
        }}
        tdsStep={tdsStep}
        setTdsStep={setTdsStep}
        tdsItem={tdsItem}
        setTdsItem={setTdsItem}
        calculateTDS={calculateTDS}
        handleGenerateJSON={() =>
          downloadJSON(
            tdsItem,
            `${tdsItem?.clientName || "TDS"}-TDS.json`
          )
        }
        handleFileReturn={handleFileTDSReturn}
        onAdd={onAdd}
        onUpdate={onUpdate}
        idKey={idKey}
      />

      <ROCReturnModal
        isOpen={isROCOpen}
        onClose={() => {
          setIsROCOpen(false);
          setRocStep(1);
        }}
        rocStep={rocStep}
        setRocStep={setRocStep}
        rocItem={rocItem}
        setRocItem={setRocItem}
        calculateROCFee={calculateROCFee}
        handleGenerateJSON={() =>
          downloadJSON(
            rocItem,
            "ROC_Return.json"
          )
        }
        handleFileReturn={handleFileROCReturn}
      />

      <MeetingNotesModal
        isOpen={isMeetingNotesOpen}
        onClose={() => {
          setIsMeetingNotesOpen(false);
          setMeetingNotesItem(null);
        }}
        meeting={meetingNotesItem}
        onUpdate={onUpdate}
      />

      <Modal
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
        title={successTitle}
        maxWidth="lg"
      >
        <div className="text-center py-8 text-slate-900 dark:text-white">
          <div className="text-6xl">
            🎉
          </div>
          <h2 className="text-3xl font-bold mt-5 text-green-600 dark:text-green-400">
            {successTitle}
          </h2>
          <div className="mt-8 space-y-4">
            <p className="text-slate-600 dark:text-slate-300">
              <b className="text-slate-900 dark:text-white">
                {successLabel}
              </b>
            </p>
            <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">{successNumber}</h3>
            <div className="inline-flex items-center gap-2 
          rounded-full 
          bg-green-50 dark:bg-green-950/40
          border border-green-200 dark:border-green-800
          px-5 py-2">
              <span className="text-slate-600 dark:text-slate-300">Status :</span>
              <span className="text-green-600 dark:text-green-400 font-bold">Filed</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              Date :
              <span className="font-medium text-slate-900 dark:text-white">
                {" "}{new Date().toLocaleDateString()}
              </span>
            </p>
          </div>
          <button
            onClick={() => {
              setIsSuccessOpen(false);
              setIsGSTReturnOpen(false);
              setIsIncomeTaxOpen(false);
              setIsTDSOpen(false);
              setIsROCOpen(false);
              setGstStep(1);
              setTaxStep(1);
              setTdsStep(1);
              setRocStep(1);
            }}
            className="
            mt-8 
            px-8 py-3 
            rounded-xl 
            bg-blue-600 
            hover:bg-blue-700 
            text-white 
            font-medium
            transition-all duration-300
            shadow-sm hover:shadow-md
          "
          >Done</button>
        </div>
      </Modal>

      {CustomModal ? (
        <CustomModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            resetForm();
          }}
          formData={formData}
          setFormData={setFormData}
          editingItem={editingItem}
          onSubmit={handleSubmit}

          onAdd={onAdd}
          onUpdate={onUpdate}
          idKey={idKey}
          resetForm={resetForm}
        />
      ) : (
        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            resetForm();
          }}
          title={editingItem ? `Edit ${title}` : `Add ${title}`}
          maxWidth="lg"
        >
          <form
            onSubmit={handleSubmit}
            className="space-y-5 max-h-96 overflow-y-auto pr-1"
          >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {fields
                .filter((f) => f.type !== "hidden")
                .map((f) => (

                  <div
                    key={f.name}
                    className={f.fullWidth ? "md:col-span-2" : ""}
                  >
                    <label
                      className="
            block text-sm font-semibold mb-2
            text-slate-700 dark:text-slate-200
            "
                    >
                      {f.label} {f.required && "*"}
                    </label>
                    {f.type === "select" ? (
                      (() => {
                        const options = dynamicOptions
                          ? dynamicOptions(f.name, formData, f)
                          : f.options || [];
                        return (
                          <select
                            value={formData[f.name]}
                            onChange={(e) => {
                              const value = e.target.value;
                              if (onFieldChange) {
                                const updated =
                                  onFieldChange(
                                    f.name,
                                    value,
                                    formData
                                  );
                                if (updated) {
                                  setFormData(updated);
                                }
                              } else {
                                setFormData({
                                  ...formData,
                                  [f.name]: value,
                                });
                              }
                            }}
                            className="
                  w-full px-4 py-3 rounded-xl
                  bg-white dark:bg-slate-900
                  text-slate-900 dark:text-white
                  border border-slate-300 dark:border-slate-600
                  focus:outline-none
                  focus:ring-2 focus:ring-blue-500
                  transition
                  "
                          >
                            {options.map((opt) => (
                              <option
                                key={opt.value}
                                value={opt.value}
                                className="bg-white dark:bg-slate-900"
                              >
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        );
                      })()
                    ) : f.type === "textarea" ? (
                      <textarea
                        value={formData[f.name]}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            [f.name]: e.target.value,
                          })
                        }
                        rows={3}
                        placeholder={f.placeholder}
                        className="
              w-full px-4 py-3 rounded-xl
              bg-white dark:bg-slate-900
              text-slate-900 dark:text-white
              border border-slate-300 dark:border-slate-600
              placeholder:text-slate-400
              focus:outline-none
              focus:ring-2 focus:ring-blue-500
              resize-none
              transition
              "
                        required={f.required}
                      />
                    ) : (
                      <input
                        type={f.type || "text"}
                        value={formData[f.name]}
                        readOnly={f.readOnly}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            [f.name]: e.target.value,
                          })
                        }
                        placeholder={f.placeholder}
                        className={`
                w-full px-4 py-3 rounded-xl
                text-slate-900 dark:text-white
                placeholder:text-slate-400
                border border-slate-300 dark:border-slate-600
                focus:outline-none
                focus:ring-2 focus:ring-blue-500
                transition
                ${f.readOnly
                            ? "bg-slate-100 dark:bg-black cursor-not-allowed"
                            : "bg-white dark:bg-slate-900"
                          }
              `}
                        required={f.required}
                      />
                    )}
                  </div>
                ))}
            </div>
            <div className="flex gap-3 pt-5">
              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
                className="flex-1 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition font-semibold">Cancel</button>
              <button
                type="submit"
                className="flex-1 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition shadow-sm hover:shadow-md">{editingItem ? "Update" : "Add"}</button>
            </div>
          </form>
        </Modal>
      )}

      <Modal
        isOpen={isImportModalOpen}
        onClose={() => {
          setIsImportModalOpen(false)
          setClientSearch("")
        }}
        title="Import Client"
        maxWidth="7xl"
      >
        <div className="p-6 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-slate-700 w-full">
          <input
            value={clientSearch}
            onChange={(e) => setClientSearch(e.target.value)}
            placeholder="Search Client..."
            className="w-full mb-4 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 
                bg-white dark:bg-black text-black dark:text-slate-100 
                placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none"
          />
          <div className="space-y-3 max-h-[800px] overflow-y-auto">
            {filteredClients.map((client, clientIndex) => (
              <div
                onClick={() => handleImportClient(client)}
                key={client.id ?? `client-${clientIndex}`}
                className="cursor-pointer rounded-xl p-6 flex justify-between items-center 
                    bg-slate-100 dark:bg-black border border-slate-200 dark:border-slate-700"
              >
                <div>
                  <h4 className="font-semibold text-black dark:text-slate-100 text-lg">
                    {client.name}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {client.gstin || client.pan || "No GSTIN"}
                  </p>
                </div>
                {/* <button
                  type="button"
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white"
                >
                  Select Client
                </button> */}
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </motion.div >
  );
};
