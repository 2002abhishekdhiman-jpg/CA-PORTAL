"use client";

import { useState } from "react";

export const useDocumentForm = (
  addDocument,
  updateDocument
) => {
  const CATEGORY_OPTIONS = [
    "PAN Card",
    "GSTIN Certificate",
    "Bank Statement",
    "Audit Report",
    "Invoice",
    "Other",
  ];

  const STATUS_OPTIONS = [
    "Pending",
    "Verified",
    "Rejected",
  ];

  const FINANCIAL_YEAR_OPTIONS = [
    "2023-24",
    "2024-25",
    "2025-26",
    "2026-27",
  ];

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [file, setFile] =
    useState(null);

  const [fileName, setFileName] =
    useState("");

  const [fileSize, setFileSize] =
    useState(0);

  const [category, setCategory] =
    useState(CATEGORY_OPTIONS[0]);

  const [clientName, setClientName] =
    useState("");

  const [clientId, setClientId] =
    useState("");

  const [editingDocument, setEditingDocument] =
    useState(null);

  const [financialYear, setFinancialYear] =
    useState(FINANCIAL_YEAR_OPTIONS[1]);

  const [status, setStatus] =
    useState("Pending");

  const [version, setVersion] =
    useState(1);

  const [tags, setTags] =
    useState("");

  const [description, setDescription] =
    useState("");


  // ======================================================
  // FILE CHANGE
  // ======================================================

  const handleFileChange = (e) => {
    const selectedFile =
      e.target.files?.[0];

    if (!selectedFile) {
      return;
    }

    setFile(selectedFile);

    setFileName(
      selectedFile.name
    );

    setFileSize(
      selectedFile.size
    );
  };


  // ======================================================
  // RESET
  // ======================================================

  const resetForm = () => {
    setFile(null);

    setFileName("");

    setFileSize(0);

    setCategory(
      CATEGORY_OPTIONS[0]
    );

    setClientName("");

    setClientId("");

    setFinancialYear(
      FINANCIAL_YEAR_OPTIONS[1]
    );

    setStatus("Pending");

    setVersion(1);

    setTags("");

    setDescription("");

    setEditingDocument(null);
  };


  // ======================================================
  // EDIT
  // ======================================================

  const startEdit = (doc) => {
    if (!doc) return;

    setEditingDocument(doc);

    // Existing file
    setFile(null);

    setFileName(
      doc.name ||
        doc.originalName ||
        ""
    );

    setFileSize(
      Number(doc.size || 0)
    );

    setCategory(
      doc.category ||
        CATEGORY_OPTIONS[0]
    );

    setClientName(
      doc.clientName || ""
    );

    setClientId(
      doc.clientId || ""
    );

    setFinancialYear(
      doc.financialYear ||
        FINANCIAL_YEAR_OPTIONS[1]
    );

    setStatus(
      doc.status ||
        "Pending"
    );

    setVersion(
      Number(doc.version || 1)
    );

    setDescription(
      doc.description || ""
    );

    setTags(
      Array.isArray(doc.tags)
        ? doc.tags.join(", ")
        : ""
    );

    setIsModalOpen(true);
  };


  // ======================================================
  // SUBMIT
  // ======================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // New document must have file
    if (!editingDocument && !file) {
      alert(
        "Please select a document."
      );

      return;
    }

    const payload = {
      file: file || null,

      name:
        file?.name ||
        fileName.trim(),

      originalName:
        file?.name ||
        fileName.trim(),

      size:
        file?.size ||
        Number(fileSize || 0),

      category,

      clientId:
        clientId || null,

      clientName:
        clientName || "",

      financialYear,

      description:
        description || "",

      status,

      version:
        Number(version || 1),

      tags: tags
        .split(",")
        .map((tag) =>
          tag.trim()
        )
        .filter(Boolean),

      uploadedBy: "CA",

      uploadedOn:
        new Date()
          .toISOString()
          .slice(0, 10),
    };

    try {
      // ------------------------------------------
      // UPDATE
      // ------------------------------------------

      if (editingDocument) {
        const id =
          editingDocument._id ||
          editingDocument.id;

        if (!id) {
          throw new Error(
            "Document ID is missing"
          );
        }

        await updateDocument(
          id,
          payload
        );
      }

      // ------------------------------------------
      // CREATE
      // ------------------------------------------

      else {
        await addDocument(
          payload
        );
      }

      resetForm();

      setIsModalOpen(false);

    } catch (error) {
      console.error(
        "Document save error:",
        error
      );

      alert(
        error?.message ||
          "Failed to save document"
      );
    }
  };


  return {
    CATEGORY_OPTIONS,
    STATUS_OPTIONS,
    FINANCIAL_YEAR_OPTIONS,
    isModalOpen,
    setIsModalOpen,
    file,
    fileName,
    setFileName,
    fileSize,
    category,
    clientName,
    clientId,
    financialYear,
    status,
    version,
    tags,
    description,
    editingDocument,
    startEdit,
    setCategory,
    setClientName,
    setClientId,
    setFinancialYear,
    setStatus,
    setVersion,
    setTags,
    setDescription,
    handleFileChange,
    handleSubmit,
    resetForm,
  };
};