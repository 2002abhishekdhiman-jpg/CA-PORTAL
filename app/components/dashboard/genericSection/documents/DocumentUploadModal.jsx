"use client";

import React from "react";
import { UploadCloud, FileText, X } from "lucide-react";
import { Modal } from "@/app/components/dashboard/Modal";

export const DocumentUploadModal = ({
  isOpen,
  onClose,
  form,
}) => {
  const {
    handleSubmit,

    fileName,
    fileSize,

    category,
    clientName,
    financialYear,
    status,
    version,
    tags,
    description,

    setCategory,
    setClientName,
    setFinancialYear,
    setStatus,
    setVersion,
    setTags,
    setDescription,

    handleFileChange,

    CATEGORY_OPTIONS,
    FINANCIAL_YEAR_OPTIONS,
    STATUS_OPTIONS,

    editingDocument,
  } = form;

  const isEditing = Boolean(editingDocument);

  const handleClose = () => {
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        isEditing
          ? "Edit Document"
          : "Upload Document"
      }
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* =========================================
            FILE
        ========================================== */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
            Document File {!isEditing && "*"}
          </label>

          <label
            htmlFor="document-file"
            className="flex flex-col items-center justify-center w-full min-h-[150px] px-4 py-6 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-700 dark:text-slate-300 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
          >
            <UploadCloud
              size={32}
              className="mb-2 text-blue-600"
            />

            <span className="font-medium">
              {fileName
                ? "Change Document"
                : "Choose Document"}
            </span>

            <span className="text-xs text-slate-500 mt-1">
              PDF, DOC, DOCX, XLS, XLSX, JPG, JPEG, PNG
            </span>

            <input
              id="document-file"
              type="file"
              accept="
                .pdf,
                .doc,
                .docx,
                .xls,
                .xlsx,
                .jpg,
                .jpeg,
                .png
              "
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {/* Selected file */}
          {fileName && (
            <div className="mt-3 flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex-shrink-0">
                  <FileText
                    size={24}
                    className="text-blue-600"
                  />
                </div>

                <div className="min-w-0">
                  <p className="font-medium text-sm text-slate-800 dark:text-white truncate">
                    {fileName}
                  </p>

                  {fileSize > 0 && (
                    <p className="text-xs text-slate-500">
                      {(
                        fileSize /
                        1024 /
                        1024
                      ).toFixed(2)}{" "}
                      MB
                    </p>
                  )}
                </div>
              </div>

              {/* File clear button */}
              {!isEditing && (
                <button
                  type="button"
                  onClick={() => {
                    handleFileChange({
                      target: {
                        files: [],
                      },
                    });
                  }}
                  className="flex-shrink-0 p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-slate-500 hover:text-red-600 transition-colors"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          )}

          {/* Edit mode information */}
          {isEditing && !fileName && (
            <p className="mt-2 text-xs text-slate-500">
              Existing document will be kept if you don't
              select a new file.
            </p>
          )}
        </div>

        {/* =========================================
            CLIENT
        ========================================== */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
            Client
          </label>

          <input
            type="text"
            value={clientName}
            onChange={(e) =>
              setClientName(e.target.value)
            }
            placeholder="Enter client name"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          />
        </div>

        {/* =========================================
            CATEGORY
        ========================================== */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
            Category
          </label>

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            {CATEGORY_OPTIONS.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* =========================================
            FINANCIAL YEAR
        ========================================== */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
            Financial Year
          </label>

          <select
            value={financialYear}
            onChange={(e) =>
              setFinancialYear(e.target.value)
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            {FINANCIAL_YEAR_OPTIONS.map(
              (item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              )
            )}
          </select>
        </div>

        {/* =========================================
            STATUS
        ========================================== */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
            Status
          </label>

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            {STATUS_OPTIONS.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* =========================================
            VERSION
        ========================================== */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
            Version
          </label>

          <input
            type="number"
            min="1"
            value={version}
            onChange={(e) =>
              setVersion(
                Math.max(
                  1,
                  Number(e.target.value) || 1
                )
              )
            }
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          />
        </div>

        {/* =========================================
            TAGS
        ========================================== */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
            Tags
          </label>

          <input
            type="text"
            value={tags}
            onChange={(e) =>
              setTags(e.target.value)
            }
            placeholder="tax, gst, invoice"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          />

          <p className="mt-1 text-xs text-slate-500">
            Separate multiple tags with commas.
          </p>
        </div>

        {/* =========================================
            DESCRIPTION
        ========================================== */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">
            Description
          </label>

          <textarea
            rows={4}
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            placeholder="Enter document description..."
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-none"
          />
        </div>

        {/* =========================================
            BUTTONS
        ========================================== */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-black text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            {isEditing
              ? "Update Document"
              : "Save Document"}
          </button>
        </div>
      </form>
    </Modal>
  );
};