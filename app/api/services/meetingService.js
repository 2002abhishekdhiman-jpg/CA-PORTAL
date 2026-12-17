const API_URL = "/api/meetings";

export const getMeetings = async () => {
  const response = await fetch(API_URL, {
    method: "GET",
    credentials: "include",
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch meetings");
  }

  return result.data || [];
};

export const createMeeting = async (meetingData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(meetingData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to create meeting");
  }

  return result.data;
};

export const updateMeeting = async (id, meetingData) => {
  const response = await fetch(API_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({
      id,
      ...meetingData,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update meeting");
  }

  return result.data;
};

export const deleteMeeting = async (id) => {
  const response = await fetch(
    `${API_URL}?id=${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to delete meeting");
  }

  return result;
};