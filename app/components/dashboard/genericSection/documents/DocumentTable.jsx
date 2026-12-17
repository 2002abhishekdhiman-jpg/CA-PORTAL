import React from "react";
import {
  FileText,
  Trash2,
  Eye,
  Pencil,
} from "lucide-react";

import { StatusBadge } from "./StatusBadge";

// ==========================================
// FORMAT FILE SIZE
// ==========================================

const formatSize = (bytes) => {
  if (!bytes) return "—";

  const kb = Number(bytes) / 1024;

  return kb < 1024
    ? `${kb.toFixed(1)} KB`
    : `${(kb / 1024).toFixed(1)} MB`;
};

// ==========================================
// GET DOCUMENT ID
// ==========================================

const getDocumentId = (doc) => {
  return doc?._id || doc?.id || null;
};

// ==========================================
// DOCUMENT TABLE
// ==========================================

export const DocumentTable = ({
  documents = [],
  onDelete,
  onEdit,
  onView,
}) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-black">
      <div className="overflow-x-auto">
        <table className="min-w-full">

          {/* =====================================
              HEADER
          ===================================== */}

          <thead className="bg-slate-100 dark:bg-slate-900/50">
            <tr className="border-b border-slate-200 dark:border-slate-700">

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                File
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Client
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                FY
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Category
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Status
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Version
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Size
              </th>

              <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Uploaded
              </th>

              <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Actions
              </th>

            </tr>
          </thead>

          {/* =====================================
              BODY
          ===================================== */}

          <tbody>

            {documents.length > 0 ? (

              documents.map((doc) => {

                // MongoDB ID
                const documentId =
                  getDocumentId(doc);

                return (
                  <tr
                    key={documentId}
                    className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors"
                  >

                    {/* =================================
                        FILE
                    ================================= */}

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
                          <FileText
                            size={18}
                            className="text-blue-600 dark:text-blue-400"
                          />
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800 dark:text-white break-all">
                            {doc.name ||
                              doc.originalName ||
                              "Unnamed Document"}
                          </p>
                        </div>

                      </div>
                    </td>

                    {/* =================================
                        CLIENT
                    ================================= */}

                    <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-200">
                      {doc.clientName || "—"}
                    </td>

                    {/* =================================
                        FINANCIAL YEAR
                    ================================= */}

                    <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-200">
                      {doc.financialYear || "—"}
                    </td>

                    {/* =================================
                        CATEGORY
                    ================================= */}

                    <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-200">
                      {doc.category || "Other"}
                    </td>

                    {/* =================================
                        STATUS
                    ================================= */}

                    <td className="px-6 py-4">
                      <StatusBadge
                        status={
                          doc.status || "Pending"
                        }
                      />
                    </td>

                    {/* =================================
                        VERSION
                    ================================= */}

                    <td className="px-6 py-4 text-sm font-medium text-slate-700 dark:text-slate-200">
                      V{doc.version || 1}
                    </td>

                    {/* =================================
                        SIZE
                    ================================= */}

                    <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-200">
                      {formatSize(doc.size)}
                    </td>

                    {/* =================================
                        UPLOADED
                    ================================= */}

                    <td className="px-6 py-4 text-sm text-slate-700 dark:text-slate-200 whitespace-nowrap">
                      {doc.uploadedOn ||
                        (doc.createdAt
                          ? new Date(
                              doc.createdAt
                            ).toLocaleDateString()
                          : "—")}
                    </td>

                    {/* =================================
                        ACTIONS
                    ================================= */}

                    <td className="px-6 py-4">

                      <div className="flex items-center justify-center gap-2">

                        {/* VIEW */}

                        <button
                          type="button"
                          onClick={() =>
                            onView?.(doc)
                          }
                          disabled={!documentId}
                          className="rounded-lg p-2 text-blue-600 transition-all duration-200 hover:bg-blue-100 hover:scale-105 dark:text-blue-400 dark:hover:bg-blue-900/30 disabled:opacity-50 disabled:cursor-not-allowed"
                          title="View"
                        >
                          <Eye size={18} />
                        </button>

                        {/* EDIT */}

                        <button
                          type="button"
                          onClick={() =>
                            onEdit?.(doc)
                          }
                          disabled={!documentId}
                          className="rounded-lg p-2 text-amber-600 transition-all duration-200 hover:bg-amber-100 hover:scale-105 dark:text-amber-400 dark:hover:bg-amber-900/30 disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Edit"
                        >
                          <Pencil size={18} />
                        </button>

                        {/* DELETE */}

                        <button
                          type="button"
                          onClick={() => {
                            if (!documentId) {
                              console.error(
                                "Document ID missing:",
                                doc
                              );
                              return;
                            }

                            onDelete?.(
                              documentId
                            );
                          }}
                          disabled={!documentId}
                          className="rounded-lg p-2 text-red-600 transition-all duration-200 hover:bg-red-100 hover:scale-105 dark:text-red-400 dark:hover:bg-red-900/30 disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>

                      </div>

                    </td>

                  </tr>
                );
              })

            ) : (

              /* =================================
                  EMPTY STATE
              ================================= */

              <tr>
                <td
                  colSpan={9}
                  className="py-14 text-center text-slate-500 dark:text-slate-400"
                >

                  <div className="flex flex-col items-center gap-3">

                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-700">
                      <FileText
                        size={28}
                        className="text-slate-400 dark:text-slate-500"
                      />
                    </div>

                    <div>

                      <p className="text-lg font-semibold text-slate-700 dark:text-slate-300">
                        No Documents Found
                      </p>

                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Upload your first document
                        to get started.
                      </p>

                    </div>

                  </div>

                </td>
              </tr>

            )}

          </tbody>

        </table>
      </div>
    </div>
  );
};