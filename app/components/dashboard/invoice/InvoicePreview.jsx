import React from "react";

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const InvoicePreview = ({ invoice }) => {
  if (!invoice) return null;

  const items =
    invoice.items?.length > 0
      ? invoice.items
      : [
        {
          description: invoice.description || "Professional Services",
          quantity: 1,
          rate: invoice.subtotal || invoice.total || 0,
          amount: invoice.subtotal || invoice.total || 0,
        },
      ];

  return (
    <div className="w-full max-w-[794px] min-h-[1123px] bg-white text-black rounded-lg shadow-xl p-8 mx-auto">
      {/* Header */}
      <div className="flex justify-between border-b pb-6">
        <div>
          <h1 className="text-3xl font-bold text-blue-700">
            CyberShoora CA
          </h1>

          <p className="text-sm text-gray-600 mt-2">
            Chartered Accountant Services
          </p>

          <p className="text-sm text-gray-600">
            GST | Income Tax | ROC | Accounting
          </p>

          {invoice.companyAddress && (
            <p className="text-sm mt-2">
              {invoice.companyAddress}
            </p>
          )}

          {invoice.companyGST && (
            <p className="text-sm">
              GSTIN : {invoice.companyGST}
            </p>
          )}

          {invoice.companyPAN && (
            <p className="text-sm">
              PAN : {invoice.companyPAN}
            </p>
          )}
        </div>

        <div className="text-right">
          <h2 className="text-4xl font-bold text-gray-700">
            INVOICE
          </h2>

          <p className="mt-3">
            <b>No :</b>{" "}
            {invoice.invoiceNumber || invoice.id}
          </p>

          <p>
            <b>Issue :</b>{" "}
            {invoice.issueDate || "-"}
          </p>

          <p>
            <b>Due :</b>{" "}
            {invoice.dueDate || "-"}
          </p>

          <span
            className={`inline-block mt-4 px-4 py-1 rounded-full text-sm font-semibold ${invoice.status === "Paid"
              ? "bg-green-100 text-green-700"
              : invoice.status === "Overdue"
                ? "bg-red-100 text-red-700"
                : "bg-yellow-100 text-yellow-700"
              }`}
          >
            {invoice.status}
          </span>
        </div>
      </div>

      {/* Client */}
      <div className="grid grid-cols-2 gap-10 mt-8">
        <div>
          <h3 className="font-bold text-gray-700 mb-3">
            Bill To
          </h3>

          <p className="font-semibold text-lg">
            {invoice.clientName}
          </p>

          {invoice.clientAddress && (
            <p className="text-gray-600">
              {invoice.clientAddress}
            </p>
          )}

          {invoice.clientGST && (
            <p className="text-gray-600">
              GSTIN : {invoice.clientGST}
            </p>
          )}

          {invoice.clientPAN && (
            <p className="text-gray-600">
              PAN : {invoice.clientPAN}
            </p>
          )}
        </div>

        <div className="text-right">
          <p>
            <b>Place of Supply</b>
          </p>

          <p>{invoice.placeOfSupply || "-"}</p>

          <div className="mt-4">
            <p>
              <b>Payment Terms</b>
            </p>

            <p>{invoice.paymentTerms || "-"}</p>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="mt-10">
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 min-w-[650px]">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-3 text-left">
                  Description
                </th>

                <th className="border p-3">
                  Qty
                </th>

                <th className="border p-3">
                  Rate
                </th>

                <th className="border p-3">
                  Amount
                </th>
              </tr>
            </thead>

            <tbody>
              {items.map((item, index) => (
                <tr key={index}>
                  <td className="border p-3">
                    {item.description}
                  </td>

                  <td className="border p-3 text-center">
                    {item.quantity}
                  </td>

                  <td className="border p-3 text-right">
                    {money(item.rate)}
                  </td>

                  <td className="border p-3 text-right">
                    {money(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Totals */}
      <div className="flex justify-end mt-8">
        <div className="w-80">
          <div className="flex justify-between py-2 border-b">
            <span>Subtotal</span>

            <span>
              {money(invoice.subtotal)}
            </span>
          </div>

          <div className="flex justify-between py-2 border-b">
            <span>CGST</span>

            <span>
              {money(invoice.cgst)}
            </span>
          </div>

          <div className="flex justify-between py-2 border-b">
            <span>SGST</span>

            <span>
              {money(invoice.sgst)}
            </span>
          </div>

          <div className="flex justify-between py-2 border-b">
            <span>IGST</span>

            <span>
              {money(invoice.igst)}
            </span>
          </div>

          <div className="flex justify-between py-2 border-b">
            <span>Discount</span>

            <span>
              - {money(invoice.discount)}
            </span>
          </div>

          <div className="flex justify-between py-4 text-xl font-bold">
            <span>Total</span>

            <span>
              {money(invoice.total)}
            </span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoice.notes && (
        <div className="mt-10">
          <h4 className="font-semibold mb-2">
            Notes
          </h4>

          <p className="text-gray-600">
            {invoice.notes}
          </p>
        </div>
      )}

      {/* Terms */}
      {invoice.terms && (
        <div className="mt-6">
          <h4 className="font-semibold mb-2">
            Terms & Conditions
          </h4>

          <p className="text-gray-600">
            {invoice.terms}
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="border-t mt-12 pt-8 flex justify-between items-end">
        <div>
          <p className="text-sm text-gray-500">
            Thank you for your business.
          </p>

          <p className="text-sm text-gray-500">
            This is a computer-generated invoice.
          </p>
        </div>

        <div className="text-center">
          <div className="h-14"></div>

          <p className="font-semibold border-t pt-2 w-48">
            Authorized Signatory
          </p>
        </div>
      </div>
    </div>
  );
};

export default InvoicePreview;