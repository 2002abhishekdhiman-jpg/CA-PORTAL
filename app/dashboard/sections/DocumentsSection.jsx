"use client";

import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";

import { TableHeader } from "@/app/components/dashboard/TableHeader";
import { DocumentStats } from "@/app/components/dashboard/genericSection/documents/DocumentStats";
import { DocumentTable } from "@/app/components/dashboard/genericSection/documents/DocumentTable";
import { DocumentUploadModal } from "@/app/components/dashboard/genericSection/documents/DocumentUploadModal";
import { ImportClientModal } from "@/app/components/dashboard/genericSection/documents/ImportClientModal";
import { useDocumentForm } from "@/app/components/dashboard/genericSection/documents/hooks/useDocumentForm";
import { DocumentPreviewModal } from "@/app/components/dashboard/genericSection/documents/DocumentPreviewModal";

import {
  getDocuments,
  createDocument,
  updateDocument as updateDocumentAPI,
  deleteDocument as deleteDocumentAPI,
} from "@/app/api/services/documentService";

import { getClients } from "@/app/api/services/clientService";

export const DocumentsSection = () => {
  const [documents, setDocuments] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [clientSearch, setClientSearch] = useState("");
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // ============================================
  // LOAD DOCUMENTS + CLIENTS
  // ============================================

  const loadDocumentData = async () => {
    try {
      setLoading(true);

      const documentsData = await getDocuments();
      const clientsData = await getClients();

      setDocuments(documentsData || []);
      setClients(clientsData || []);
    } catch (error) {
      console.error("Failed to load document data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDocumentData();
  }, []);

  // ============================================
  // CREATE DOCUMENT
  // ============================================

  const addDocument = async (data) => {
    try {
      console.log("DOCUMENT DATA SENT TO API:", data);

      const newDocument = await createDocument(data);

      console.log("DOCUMENT CREATED:", newDocument);

      setDocuments((prev) => [
        newDocument,
        ...prev,
      ]);

      return newDocument;
    } catch (error) {
      console.error("CREATE DOCUMENT ERROR:", error);

      throw new Error(
        error?.message || "Failed to create document"
      );
    }
  };

  // ============================================
  // UPDATE DOCUMENT
  // ============================================

  const updateDocument = async (id, data) => {
    try {
      if (!id) {
        throw new Error("Document ID is required");
      }

      const updatedDocument = await updateDocumentAPI(id, data);

      setDocuments((prev) =>
        prev.map((item) =>
          item._id === id
            ? updatedDocument
            : item
        )
      );

      return updatedDocument;
    } catch (error) {
      console.error("Failed to update document:", error);
      throw error;
    }
  };

  // ============================================
  // DELETE DOCUMENT
  // ============================================

  const deleteDocument = async (id) => {
    try {
      if (!id) {
        throw new Error("Document ID is required");
      }

      await deleteDocumentAPI(id);

      setDocuments((prev) =>
        prev.filter(
          (item) => item._id !== id
        )
      );
    } catch (error) {
      console.error("Failed to delete document:", error);
      throw error;
    }
  };

  // ============================================
  // DOCUMENT FORM
  // IMPORTANT:
  // updateDocument is defined BEFORE this
  // ============================================

  const documentForm = useDocumentForm(
    addDocument,
    updateDocument
  );

  // ============================================
  // VIEW DOCUMENT
  // ============================================

  const handleView = (doc) => {
    setSelectedDocument(doc);
    setIsPreviewOpen(true);
  };

  // ============================================
  // SEARCH DOCUMENTS
  // ============================================

  const filtered = useMemo(() => {
    if (!searchTerm.trim()) {
      return documents;
    }

    const q = searchTerm.toLowerCase();

    return documents.filter((document) =>
      (document.name || "")
        .toLowerCase()
        .includes(q) ||

      (document.category || "")
        .toLowerCase()
        .includes(q) ||

      (document.clientName || "")
        .toLowerCase()
        .includes(q)
    );
  }, [documents, searchTerm]);

  // ============================================
  // SEARCH CLIENTS
  // ============================================

  const filteredClients = useMemo(() => {
    const q = clientSearch.toLowerCase();

    return clients.filter((client) =>
      (client.clientName || "")
        .toLowerCase()
        .includes(q) ||

      (client.gstin || "")
        .toLowerCase()
        .includes(q)
    );
  }, [clients, clientSearch]);

  // ============================================
  // IMPORT CLIENT
  // ============================================

  const handleImportClient = (client) => {
    setIsImportModalOpen(false);
    setClientSearch("");

    // Reset previous document form
    documentForm.resetForm();

    // Selected client ko document ke saath link karo
    documentForm.setClientId(
      client?._id || client?.id || ""
    );

    // Client name automatically fill karo
    documentForm.setClientName(
      client?.clientName || client?.name || ""
    );

    // Document upload modal open karo
    documentForm.setIsModalOpen(true);
  };
  // ============================================
  // EDIT
  // ============================================

  const handleEdit = (document) => {
    documentForm.startEdit(document);
  };

  // ============================================
  // DELETE
  // ============================================

  const handleDelete = async (id) => {
    if (!confirm("Delete this document record?")) {
      return;
    }

    try {
      await deleteDocument(id);
    } catch (error) {
      alert(
        error.message ||
        "Failed to delete document"
      );
    }
  };

  // ============================================
  // LOADING
  // ============================================

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-slate-500">
          Loading documents...
        </p>
      </div>
    );
  }

  // ============================================
  // UI
  // ============================================

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <TableHeader
        title="Documents"
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        actionButtons={[
          {
            label: "Import Client",
            variant: "secondary",
            onClick: () => {
              documentForm.resetForm();
              setIsImportModalOpen(true);
            },
          },
          {
            label: "+ Upload Document",
            onClick: () => {
              documentForm.resetForm();
              documentForm.setIsModalOpen(true);
            },
          },
        ]}
      />

      <DocumentStats
        documents={documents}
      />

      <DocumentTable
        documents={filtered}
        onDelete={handleDelete}
        onView={handleView}
        onEdit={handleEdit}
      />

      {/* ================================
          UPLOAD / EDIT MODAL
      ================================= */}

      <DocumentUploadModal
        isOpen={documentForm.isModalOpen}
        onClose={() => {
          documentForm.setIsModalOpen(false);
          documentForm.resetForm();
        }}
        form={documentForm}
      />

      {/* ================================
          PREVIEW MODAL
      ================================= */}

      <DocumentPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => {
          setIsPreviewOpen(false);
          setSelectedDocument(null);
        }}
        document={selectedDocument}
      />

      {/* ================================
          IMPORT CLIENT MODAL
      ================================= */}

      <ImportClientModal
        isOpen={isImportModalOpen}
        onClose={() => {
          setIsImportModalOpen(false);
          setClientSearch("");
        }}
        clientSearch={clientSearch}
        setClientSearch={setClientSearch}
        filteredClients={filteredClients}
        onSelectClient={handleImportClient}
      />
    </motion.div>
  );
};