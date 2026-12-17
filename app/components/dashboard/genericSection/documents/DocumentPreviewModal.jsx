import React from "react";
import { Modal } from "@/app/components/dashboard/Modal";
import { Building2, FileText, User, Tag, Calendar, Layers, Info } from "lucide-react";

export const DocumentPreviewModal = ({
  isOpen,
  onClose,
  document,
}) => {
  if (!document) return null;

  const DetailRow = ({ icon, label, value }) => (
    <div className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 p-3">
      <div className="text-blue-600 dark:text-blue-400 mt-0.5">
        {icon}
      </div>

      <div className="flex-1">
        <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {label}
        </p>

        <p className="mt-1 font-medium text-slate-900 dark:text-white break-words">
          {value || "-"}
        </p>
      </div>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Document Details"
      maxWidth="4xl"
    >
      <div className="space-y-6">

        {/* Company Header */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">
                Document Management System
              </p>

              <h2 className="text-3xl font-bold mt-1">
                CyberShoora
              </h2>

              <p className="mt-2 text-blue-100">
                Secure Document Preview
              </p>
            </div>

            <div className="rounded-2xl bg-white/15 p-4">
              <Building2 size={40} />
            </div>
          </div>
        </div>

        {/* Document Name */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Document Name
          </p>

          <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white break-words">
            {document.name}
          </h3>
        </div>

        {/* Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <DetailRow
            icon={<User size={20} />}
            label="Client"
            value={document.clientName}
          />

          <DetailRow
            icon={<Layers size={20} />}
            label="Category"
            value={document.category}
          />

          <DetailRow
            icon={<Calendar size={20} />}
            label="Financial Year"
            value={document.financialYear}
          />

          <DetailRow
            icon={<FileText size={20} />}
            label="Status"
            value={document.status}
          />

          <DetailRow
            icon={<Info size={20} />}
            label="Version"
            value={document.version}
          />

          <DetailRow
            icon={<Tag size={20} />}
            label="Tags"
            value={
              document.tags?.length
                ? document.tags.join(", ")
                : "-"
            }
          />

        </div>

        {/* Description */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black p-5">
          <h4 className="font-semibold text-slate-900 dark:text-white mb-3">
            Description
          </h4>

          <p className="text-slate-600 dark:text-slate-300 leading-7">
            {document.description || "No description available."}
          </p>
        </div>

      </div>
    </Modal>
  );
};