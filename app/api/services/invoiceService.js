const API_URL = "/api/invoices";

export const getInvoices = async () => {
  const response = await fetch(API_URL, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch invoices");
  }

  return result.data || [];
};

export const createInvoice = async (invoiceData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(invoiceData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to create invoice");
  }

  return result.data;
};

export const updateInvoice = async (id, invoiceData) => {
  const response = await fetch(API_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      id,
      ...invoiceData,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update invoice");
  }

  return result.data;
};

export const deleteInvoice = async (id) => {
  const response = await fetch(
    `${API_URL}?id=${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to delete invoice");
  }

  return result;
};