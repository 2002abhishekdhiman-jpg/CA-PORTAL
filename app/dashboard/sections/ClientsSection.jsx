import React, { useState, useEffect, useRef } from "react";
import { Eye, Share2, Download, Printer } from "lucide-react";
import { GenericSection } from "@/app/components/dashboard/GenericSection";
import { escapeHTML } from '@/utils/htmlUtils'
import {
  getClients,
  createClient,
  updateClient as updateClientAPI,
  deleteClient as deleteClientAPI,
} from "@/app/api/services/clientService";
export const ClientsSection = () => {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewClient, setPreviewClient] = useState(null);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const menuRef = useRef(null);
  useEffect(() => {
    const loadClients = async () => {
      try {
        const data = await getClients();
        setClients(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadClients();
  }, []);
  const addClient = async (clientData) => {
    try {
      const newClient = await createClient(clientData);

      console.log("Created client:", newClient);

      setClients((prev) => [newClient, ...prev]);

      return newClient;
    } catch (error) {
      console.error("Failed to create client:", error);
      alert(error.message || "Failed to create client");
      throw error;
    }
  };

  const updateClient = async (id, clientData) => {
    try {
      const updatedClient = await updateClientAPI(id, clientData);

      setClients((prev) =>
        prev.map((client) =>
          client._id === id ? updatedClient : client
        )
      );

      return updatedClient;
    } catch (error) {
      console.error("Failed to update client:", error);
      alert(error.message || "Failed to update client");
      throw error;
    }
  };

  const deleteClient = async (id) => {
    try {
      await deleteClientAPI(id);

      setClients((prev) =>
        prev.filter((client) => client._id !== id)
      );
    } catch (error) {
      console.error("Failed to delete client:", error);
      alert(error.message || "Failed to delete client");
      throw error;
    }
  };


  // Close dropdown menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  // 1. Preview Handler
  const handlePreview = (client) => {
    setPreviewClient(client);
    setIsPreviewOpen(true);
    setOpenMenuId(null);
  };

  // 2. Share Handler
  const handleShare = async (client) => {
    setOpenMenuId(null);
    const shareText = `Client Profile: ${client.name}\nBusiness: ${client.businessName}\nPAN: ${client.pan}\nEmail: ${client.email}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${client.name} - Profile Details`,
          text: shareText,
        });
      } catch (err) {
      }
    } else {
      navigator.clipboard.writeText(shareText);
      alert("Client profile info copied to clipboard!");
    }
  };

  // 3. Functional PDF Download Handler (using jsPDF)
  const handleDownloadPDF = async (client) => {
    setOpenMenuId(null);
    try {
      // Next.js SSR safe dynamic import
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF();

      // Styling and Headers
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(15, 23, 42); // black
      doc.text("Client Profile Report", 14, 20);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139); // slate-500
      doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 26);

      // Divider Line
      doc.setDrawColor(226, 232, 240); // slate-200
      doc.line(14, 30, 196, 30);

      // Helper function to print rows cleanly
      let yOffset = 42;
      const printRow = (label, value) => {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.setTextColor(71, 85, 105); // slate-600
        doc.text(`${label}:`, 14, yOffset);

        doc.setFont("helvetica", "normal");
        doc.setTextColor(30, 41, 59); // slate-800
        doc.text(String(value || "-"), 60, yOffset);
        yOffset += 10;
      };

      // Populate Data fields
      printRow("Full Name", client.name);
      printRow("Business Name", client.businessName);
      printRow("Business Type", client.businessType);
      printRow("Current Status", client.status);
      printRow("PAN Number", client.pan);
      printRow("GSTIN", client.gstin);
      printRow("TAN", client.tan);
      printRow("Email Address", client.email);
      printRow("Phone Number", client.phone);
      printRow("State", client.state);

      // Multi-line address handling
      if (client.address) {
        doc.setFont("helvetica", "bold");
        doc.setTextColor(71, 85, 105);
        doc.text("Address:", 14, yOffset);

        doc.setFont("helvetica", "normal");
        doc.setTextColor(30, 41, 59);
        const splitAddress = doc.splitTextToSize(client.address, 130);
        doc.text(splitAddress, 60, yOffset);
        yOffset += (splitAddress.length * 6) + 4;
      }

      if (client.notes) {
        doc.setFont("helvetica", "bold");
        doc.setTextColor(71, 85, 105);
        doc.text("Additional Notes:", 14, yOffset);

        doc.setFont("helvetica", "normal");
        doc.setTextColor(30, 41, 59);
        const splitNotes = doc.splitTextToSize(client.notes, 130);
        doc.text(splitNotes, 60, yOffset);
      }

      // Trigger standard browser download
      const safeFileName = String(client.name || "client")
        .replace(/[^a-zA-Z0-9_-]/g, "_")
        .toLowerCase();

      const fileName = `${safeFileName}_profile.pdf`;
      doc.save(fileName);

    } catch (error) {
      console.error("Failed to generate PDF:", error);
      alert("Error generating PDF. Please ensure jspdf dependency is installed.");
    }
  };

  // 4. Print Handler
  const handlePrint = (client) => {
    setOpenMenuId(null);

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Popup blocked. Please allow popups to print.");
      return;
    }

    printWindow.document.write(`
    <html>
      <head>
        <title>
          Print Profile - ${escapeHTML(client.name)}
        </title>

        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 40px;
            color: #1e293b;
          }

          .header {
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 15px;
            margin-bottom: 30px;
          }

          .card {
            background:#f8fafc;
            padding:15px;
            border-radius:8px;
            border:1px solid #edf2f7;
            margin-bottom:10px;
          }

          .label {
            font-weight:600;
            color:#64748b;
            font-size:12px;
          }

          .value {
            font-size:15px;
            color:#334155;
          }
        </style>
      </head>
      <body>
        <div className="header">
          <h1>
            Client Details: ${escapeHTML(client.name)}
          </h1>
          <p>
            Generated on:
            ${new Date().toLocaleDateString()}
          </p>
        </div>
        <div className="card">
          <div className="label">Full Name</div>
          <div className="value">
            ${escapeHTML(client.name || "-")}
          </div>
        </div>
        <div className="card">
          <div className="label">Business Name</div>
          <div className="value">
            ${escapeHTML(client.businessName || "-")}
          </div>
        </div>
        <div className="card">
          <div className="label">Business Type</div>
          <div className="value">
            ${escapeHTML(client.businessType || "-")}
          </div>
        </div>
        <div className="card">
          <div className="label">PAN</div>
          <div className="value">
            ${escapeHTML(client.pan || "-")}
          </div>
        </div>
        <div className="card">
          <div className="label">GSTIN</div>
          <div className="value">
            ${escapeHTML(client.gstin || "-")}
          </div>
        </div>
        <div className="card">
          <div className="label">Email</div>
          <div className="value">
            ${escapeHTML(client.email || "-")}
          </div>
        </div>
        <div className="card">
          <div className="label">Phone</div>
          <div className="value">
            ${escapeHTML(client.phone || "-")}
          </div>
        </div>
        <div className="card">
          <div className="label">Address</div>
          <div className="value">
            ${escapeHTML(client.address || "-")}
          </div>
        </div>
        <div className="card">
          <div className="label">Notes</div>
          <div className="value">
            ${escapeHTML(client.notes || "-")}
          </div>
        </div>
        <script>
          window.onload = function(){
            window.print();
            window.close();
          }
        </script>
      </body>
    </html>
  `);
    printWindow.document.close();
  };

  return (
    <GenericSection
      title="Client Management"
      addLabel="+ Add Client"
      idKey="_id"
      data={clients}
      onAdd={addClient}
      onUpdate={updateClient}
      onDelete={deleteClient}

      searchKeys={[
        "name",
        "businessName",
        "pan",
        "gstin",
        "email"
      ]}

      columns={[
        { key: "name", label: "Client" },
        { key: "businessName", label: "Business" },
        { key: "email", label: "Email" },
        { key: "pan", label: "PAN" },
        { key: "status", label: "Status" }
      ]}

      fields={[
        {
          name: "name",
          label: "Full Name",
          placeholder: "Enter client name",
          required: true,
          regex: /^[A-Za-z ]{3,50}$/,
          errorMessage: "Name should contain only letters and spaces.",
        },
        {
          name: "businessName",
          label: "Business Name",
          placeholder: "Enter business name",
          required: true,
          regex: /^[A-Za-z0-9 .,&()-]{3,100}$/,
          errorMessage: "Invalid Business Name.",
        },
        {
          name: "pan",
          label: "PAN",
          placeholder: "ABCDE1234F",
          required: true,
          regex: /^[A-Z]{5}[0-9]{4}[A-Z]$/,
          errorMessage: "Invalid PAN Number.",
        },
        {
          name: "gstin",
          label: "GSTIN",
          placeholder: "27ABCDE1234F1Z5",
          regex: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/,
          errorMessage: "Invalid GSTIN.",
        },
        {
          name: "tan",
          label: "TAN",
          placeholder: "DELA12345B",
          regex: /^[A-Z]{4}[0-9]{5}[A-Z]$/,
          errorMessage: "Invalid TAN.",
        },
        {
          name: "aadhaar",
          label: "Aadhaar",
          placeholder: "123456789012",
          regex: /^[2-9]{1}[0-9]{11}$/,
          errorMessage: "Invalid Aadhaar Number.",
        },
        {
          name: "email",
          label: "Email",
          type: "email",
          placeholder: "abc@gmail.com",
          required: true,
          regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          errorMessage: "Invalid Email Address.",
        },
        {
          name: "phone",
          label: "Phone",
          placeholder: "9876543210",
          required: true,
          regex: /^[6-9][0-9]{9}$/,
          errorMessage: "Invalid Mobile Number.",
        },
        {
          name: "address",
          label: "Address",
          type: "textarea",
          placeholder: "Enter address",
          required: true,
        },
        {
          name: "state",
          label: "State",
          placeholder: "Uttar Pradesh",
          required: true,
          regex: /^[A-Za-z ]{2,50}$/,
          errorMessage: "Invalid State Name.",
        },
        {
          name: "businessType",
          label: "Business Type",
          type: "select",
          options: [
            { label: "Proprietorship", value: "Proprietorship" },
            { label: "Partnership", value: "Partnership" },
            { label: "Private Limited", value: "Private Limited" },
            { label: "LLP", value: "LLP" },
            { label: "Trust", value: "Trust" },
          ],
        },
        {
          name: "assignedCA",
          label: "Assigned CA",
          placeholder: "CA Rahul Sharma",
          regex: /^[A-Za-z .]{3,50}$/,
          errorMessage: "Invalid CA Name.",
        },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: [
            { label: "Active", value: "Active" },
            { label: "Inactive", value: "Inactive" },
            { label: "Suspended", value: "Suspended" },
          ],
        },
        {
          name: "financialYear",
          label: "Financial Year",
          placeholder: "2024-25",
          regex: /^[0-9]{4}-[0-9]{2}$/,
          errorMessage: "Financial Year format should be 2024-25.",
        },
        {
          name: "notes",
          label: "Notes",
          type: "textarea",
          placeholder: "Additional notes...",
        },
      ]}
      extraActions={[
        {
          label: "Preview",
          icon: Eye,
          onClick: handlePreview
        },
        {
          label: "Share",
          icon: Share2,
          onClick: handleShare
        },
        {
          label: "Download PDF",
          icon: Download,
          onClick: handleDownloadPDF
        },
        {
          label: "Print",
          icon: Printer,
          onClick: handlePrint
        }
      ]}
    />
  );
};