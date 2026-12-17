const API_URL = "/api/documents";

// ==========================================
// GET DOCUMENTS
// ==========================================

export const getDocuments = async () => {
  const response = await fetch(API_URL, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result?.message ||
        "Failed to fetch documents"
    );
  }

  return result.data || [];
};

// ==========================================
// CREATE DOCUMENT
// ==========================================

export const createDocument = async (data) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  const result = await response.json();

  console.log(
    "CREATE DOCUMENT API RESPONSE:",
    {
      status: response.status,
      result,
    }
  );

  if (!response.ok || !result.success) {
    throw new Error(
      result?.message ||
        "Failed to create document"
    );
  }

  return result.data;
};

// ==========================================
// UPDATE DOCUMENT
// ==========================================

export const updateDocument = async (
  id,
  documentData
) => {
  if (!id) {
    throw new Error(
      "Document ID is required"
    );
  }

  const response = await fetch(API_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      id,
      ...documentData,
    }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result?.message ||
        "Failed to update document"
    );
  }

  return result.data;
};

// ==========================================
// DELETE DOCUMENT
// ==========================================

export const deleteDocument = async (id) => {
  if (!id) {
    throw new Error(
      "Document ID is required"
    );
  }

  const response = await fetch(
    `${API_URL}?id=${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result?.message ||
        "Failed to delete document"
    );
  }

  return result.data;
};