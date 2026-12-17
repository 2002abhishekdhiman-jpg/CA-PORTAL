const API_URL = "/api/tds-returns";

export const getTDSRecords = async () => {
  const response = await fetch(API_URL, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to fetch TDS records"
    );
  }

  return result.data || [];
};

export const createTDSRecord = async (tdsData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(tdsData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to create TDS record"
    );
  }

  return result.data;
};

export const updateTDSRecord = async (id, tdsData) => {
  const response = await fetch(API_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      id,
      ...tdsData,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to update TDS record"
    );
  }

  return result.data;
};

export const deleteTDSRecord = async (id) => {
  const response = await fetch(
    `${API_URL}?id=${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to delete TDS record"
    );
  }

  return result;
};