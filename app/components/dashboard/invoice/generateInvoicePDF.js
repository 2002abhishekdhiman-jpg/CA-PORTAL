import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";


export const generateInvoicePDF = (invoice) => {

  const doc = new jsPDF();


  const companyName =
    invoice.companyName || "Your Company Name";


  const subtotal =
    Number(invoice.subtotal ?? invoice.amount ?? 0);


  const gstRate =
    Number(invoice.gst ?? 18);


  const gstAmount =
    (subtotal * gstRate) / 100;


  const discount =
    Number(invoice.discount || 0);


  const total =
    subtotal + gstAmount - discount;



  // Header

  doc.setFontSize(20);
  doc.text(
    "TAX INVOICE",
    105,
    20,
    {
      align: "center"
    }
  );


  doc.setFontSize(12);

  doc.text(
    companyName,
    15,
    35
  );


  doc.setFontSize(10);


  doc.text(
    invoice.companyAddress || "",
    15,
    42
  );


  doc.text(
    `GSTIN: ${invoice.companyGST || "-"}`,
    15,
    50
  );


  doc.text(
    `PAN: ${invoice.companyPAN || "-"}`,
    15,
    57
  );
  // Invoice Details

  doc.line(
    15,
    62,
    195,
    62
  );
  doc.text(
    `Invoice No: ${invoice.invoiceNumber}`,
    15,
    72
  );
  doc.text(
    `Date: ${invoice.invoiceDate || invoice.issueDate}`,
    130,
    72
  );
  // Client Details
  doc.setFontSize(12);
  doc.text(
    "Bill To:",
    15,
    90
  );
  doc.setFontSize(10);
  doc.text(
    invoice.clientName || "-",
    15,
    98
  );
  doc.text(
    invoice.clientAddress || "",
    15,
    105
  );
  doc.text(
    `GSTIN: ${invoice.clientGST || "-"}`,
    15,
    112
  );
  // Items Table
  const items =
    invoice.items || [];
  autoTable(doc, {
    startY: 125,
    head: [
      [
        "Description",
        "Qty",
        "Rate",
        "Amount"
      ]
    ],

    body:
      items.map(item => [
        item.description || "",
        item.quantity || 0,
        `₹ ${item.rate || 0}`,
        `₹ ${item.amount || 0}`
      ]),
    theme: "grid",
  });
  const finalY =
    doc.lastAutoTable.finalY + 15;
  // Totals
  autoTable(doc, {
    startY: finalY,
    theme: "plain",
    body: [
      [
        "Subtotal",
        `₹ ${subtotal.toFixed(2)}`
      ],
      [
        `GST (${gstRate}%)`,
        `₹ ${gstAmount.toFixed(2)}`
      ],
      [
        "Discount",
        `₹ ${discount.toFixed(2)}`
      ],
      [
        "Total",
        `₹ ${total.toFixed(2)}`
      ]
    ],
    columnStyles: {
      1: {
        halign: "right"
      }
    }
  });
  const footerY =
    doc.lastAutoTable.finalY + 20;
  doc.text(
    "Terms & Conditions:",
    15,
    footerY
  );
  doc.text(
    invoice.terms || "Payment due as per agreement.",
    15,
    footerY + 8
  );
  doc.save(
    `${invoice.invoiceNumber || "Invoice"}.pdf`
  );
};