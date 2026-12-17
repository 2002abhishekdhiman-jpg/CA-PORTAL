"use client";

import React from "react";
import { Modal } from "@/app/components/dashboard/Modal";

const InvoiceModal = ({
  isOpen,
  onClose,
  formData,
  setFormData,
  editingItem,
  onSubmit,
}) => {

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...formData.items];

    updatedItems[index][field] = value;

    updatedItems[index].amount =
      Number(updatedItems[index].quantity) *
      Number(updatedItems[index].rate);

    setFormData((prev) => ({
      ...prev,
      items: updatedItems,
    }));
  };

  const addItem = () => {
    setFormData((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          description: "",
          quantity: 1,
          rate: 0,
          amount: 0,
        },
      ],
    }));
  };

  const removeItem = (index) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  const inputClass = `
w-full px-4 py-2.5 rounded-xl
bg-white dark:bg-slate-900
text-slate-900 dark:text-white
border border-slate-300 dark:border-slate-600
placeholder:text-slate-400
focus:outline-none focus:ring-2 focus:ring-blue-500
transition
`;

  const readonlyClass = `
w-full px-4 py-2.5 rounded-xl
bg-slate-100 dark:bg-black
text-slate-700 dark:text-slate-300
border border-slate-300 dark:border-slate-600
cursor-not-allowed
`;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingItem ? "Edit Invoice" : "Create Invoice"}
      maxWidth="4xl"
    >

      <form onSubmit={onSubmit} className="mt-4 max-h-[75vh] overflow-y-auto pr-2 text-slate-800 dark:text-slate-200">
        {/* Basic Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block mb-2 font-semibold text-slate-700 dark:text-slate-300">
              Invoice Number
            </label>
            <input
              type="text"
              name="invoiceNumber"
              value={formData.invoiceNumber || ""}
              readOnly
              className={readonlyClass}
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-slate-700 dark:text-slate-300">
              Invoice Date
            </label>
            <input
              type="date"
              name="invoiceDate"
              value={formData.invoiceDate || ""}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        {/* Client & Company Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Company Details */}
          <div className="border border-slate-200 dark:border-slate-700 rounded-2xl p-5 bg-white dark:bg-slate-900 space-y-3">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 mb-1">
              From
            </h3>
            <input
              type="text"
              placeholder="Company Name"
              name="companyName"
              value={formData.companyName || ""}
              onChange={handleChange}
              className={inputClass}
            />
            <textarea
              placeholder="Company Address"
              name="companyAddress"
              value={formData.companyAddress || ""}
              onChange={handleChange}
              className={inputClass}
              rows={3}
            />
            <input
              type="text"
              placeholder="GSTIN"
              name="companyGST"
              value={formData.companyGST || ""}
              onChange={handleChange}
              className={inputClass}
            />
            <input
              type="text"
              placeholder="PAN"
              name="companyPAN"
              value={formData.companyPAN || ""}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          {/* Client Details */}
          <div className="border border-slate-200 dark:border-slate-700 rounded-2xl p-5 bg-white dark:bg-slate-900 space-y-3">
            <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 mb-1">
              Bill To
            </h3>
            <input
              type="text"
              placeholder="Client Name"
              value={formData.clientName || ""}
              readOnly
              className={readonlyClass}
            />
            <textarea
              placeholder="Client Address"
              name="clientAddress"
              value={formData.clientAddress || ""}
              onChange={handleChange}
              className={inputClass}
              rows={3}
            />
            <input
              type="text"
              placeholder="Client GSTIN"
              name="clientGST"
              value={formData.clientGST || ""}
              onChange={handleChange}
              className={inputClass}
            />
            <input
              type="text"
              placeholder="Client PAN"
              name="clientPAN"
              value={formData.clientPAN || ""}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        {/* Description & Amount */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block mb-2 font-semibold text-slate-700 dark:text-slate-300">
              Description
            </label>
            <input
              type="text"
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-slate-700 dark:text-slate-300">
              Amount
            </label>
            <input
              type="number"
              name="amount"
              value={formData.amount || ""}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block mb-2 font-semibold text-slate-700 dark:text-slate-300">
              Issue Date
            </label>
            <input
              type="date"
              name="issueDate"
              value={formData.issueDate || ""}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-slate-700 dark:text-slate-300">
              Due Date
            </label>
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate || ""}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        {/* Invoice Items Table */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-3">
            <label className="font-semibold text-lg text-slate-800 dark:text-slate-200">
              Invoice Items
            </label>
            <button
              type="button"
              onClick={addItem}
              className="px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors font-medium text-sm"
            >
              + Add Item
            </button>
          </div>

          <div className="overflow-x-auto max-h-[250px] overflow-y-auto border border-slate-200 dark:border-slate-700 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-100 dark:bg-black text-slate-700 dark:text-slate-300 sticky top-0">
                <tr>
                  <th className="p-3 text-left">Description</th>
                  <th className="p-3 text-center">Qty</th>
                  <th className="p-3 text-center">Rate</th>
                  <th className="p-3 text-right">Amount</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-900">
                {formData.items?.map((item, index) => (
                  <tr key={index}>
                    <td className="p-2">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) =>
                          handleItemChange(index, "description", e.target.value)
                        }
                        className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-black border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </td>

                    <td className="p-2">
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) =>
                          handleItemChange(index, "quantity", e.target.value)
                        }
                        className="w-20 mx-auto block px-3 py-1.5 rounded-lg bg-white dark:bg-black border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </td>

                    <td className="p-2">
                      <input
                        type="number"
                        value={item.rate}
                        onChange={(e) =>
                          handleItemChange(index, "rate", e.target.value)
                        }
                        className="w-24 mx-auto block px-3 py-1.5 rounded-lg bg-white dark:bg-black border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </td>

                    <td className="p-2 font-semibold text-right text-slate-800 dark:text-slate-200">
                      ₹ {item.amount}
                    </td>

                    <td className="p-2 text-center">
                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Invoice Summary */}
        <div className="flex justify-end mb-6">
          <div className="w-full max-w-sm space-y-3 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold">₹ {formData.amount || 0}</span>
            </div>

            <div className="flex justify-between items-center gap-4">
              <span>GST (%)</span>
              <input
                type="number"
                value={formData.gst || 18}
                onChange={(e) => {
                  const gst = Number(e.target.value);
                  setFormData((prev) => ({
                    ...prev,
                    gst,
                  }));
                }}
                className={`${inputClass} w-28 text-right`}
              />
            </div>

            <div className="flex justify-between items-center gap-4">
              <span>Discount</span>
              <input
                type="number"
                value={formData.discount || 0}
                onChange={(e) => {
                  setFormData((prev) => ({
                    ...prev,
                    discount: Number(e.target.value),
                  }));
                }}
                className={`${inputClass} w-28 text-right`}
              />
            </div>

            <hr className="border-slate-200 dark:border-slate-700" />

            <div className="flex justify-between text-xl font-bold text-slate-900 dark:text-slate-100">
              <span>Total</span>
              <span>
                ₹{" "}
                {(
                  Number(formData.amount || 0) +
                  (Number(formData.amount || 0) * Number(formData.gst || 18)) / 100 -
                  Number(formData.discount || 0)
                ).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="mb-6">
          <label className="block mb-2 font-semibold text-slate-700 dark:text-slate-300">
            Status
          </label>
          <select
            name="status"
            value={formData.status || "Pending"}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="Pending" className="bg-white dark:bg-black text-slate-900 dark:text-slate-100">Pending</option>
            <option value="Paid" className="bg-white dark:bg-black text-slate-900 dark:text-slate-100">Paid</option>
            <option value="Overdue" className="bg-white dark:bg-black text-slate-900 dark:text-slate-100">Overdue</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-medium bg-slate-200 hover:bg-slate-300 dark:bg-black dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-sm"
          >
            {editingItem ? "Update Invoice" : "Create Invoice"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default InvoiceModal;