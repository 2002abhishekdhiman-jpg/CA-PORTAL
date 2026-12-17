"use client";

import React from "react";
import { Modal } from "@/app/components/dashboard/Modal";

export const ImportClientModal = ({
  isOpen,
  onClose,
  clientSearch,
  setClientSearch,
  filteredClients = [],
  onSelectClient,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Import Client"
      maxWidth="2xl"
    >
      <div className="space-y-5">
        {/* =========================================
            SEARCH
        ========================================== */}
        <input
          type="text"
          value={clientSearch || ""}
          onChange={(e) =>
            setClientSearch(e.target.value)
          }
          placeholder="Search Client..."
          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-black text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        />

        {/* =========================================
            CLIENT LIST
        ========================================== */}
        <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
          {filteredClients.length > 0 ? (
            filteredClients.map((client) => {
              // MongoDB document ID
              const clientId =
                client?._id || client?.id;

              // Your Client model uses clientName
              const clientName =
                client?.clientName ||
                client?.name ||
                "Unnamed Client";

              const gstin =
                client?.gstin || "N/A";

              return (
                <div
                  key={clientId}
                  className="flex justify-between items-center gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  {/* Client Information */}
                  <div className="min-w-0">
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {clientName}
                    </h4>

                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      GSTIN: {gstin}
                    </p>

                    {client?.email && (
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                        {client.email}
                      </p>
                    )}
                  </div>

                  {/* Select Button */}
                  <button
                    type="button"
                    onClick={() =>
                      onSelectClient(client)
                    }
                    className="flex-shrink-0 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors shadow-sm"
                  >
                    Select
                  </button>
                </div>
              );
            })
          ) : (
            /* =======================================
               EMPTY STATE
            ======================================== */
            <div className="text-center py-10 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
              {clientSearch?.trim()
                ? "No clients found matching your search."
                : "No clients found."}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};