import React, { useEffect, useState } from "react";
import { GenericSection } from "@/app/components/dashboard/GenericSection";
import {
  getMeetings,
  createMeeting,
  updateMeeting as updateMeetingAPI,
  deleteMeeting as deleteMeetingAPI,
} from "@/app/api/services/meetingService";

import { getClients } from "@/app/api/services/clientService";

const STATUS_OPTIONS = [
  { label: "Scheduled", value: "Scheduled" },
  { label: "Today", value: "Today" },
  { label: "Upcoming", value: "Upcoming" },
  { label: "Completed", value: "Completed" },
  { label: "Cancelled", value: "Cancelled" },
  { label: "Missed", value: "Missed" },
];

export const MeetingsSection = () => {

  const [meetings, setMeetings] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);



  const loadMeetingData = async () => {
    try {
      setLoading(true);

      const [clientsData, meetingsData] = await Promise.all([
        getClients(),
        getMeetings(),
      ]);

      setClients(clientsData || []);
      setMeetings(meetingsData || []);
    } catch (error) {
      console.error("Failed to load meeting data:", error);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!("Notification" in window)) return;

    if (Notification.permission === "default") {
      Notification.requestPermission();
    }

    const interval = setInterval(() => {
      const now = new Date();

      meetings.forEach((meeting) => {
        if (
          meeting.status !== "Scheduled" ||
          meeting.reminderSent
        ) {
          return;
        }

        if (!meeting.date || !meeting.startTime) {
          return;
        }

        const meetingTime = new Date(
          `${meeting.date}T${meeting.startTime}`
        );

        const diff =
          (meetingTime.getTime() - now.getTime()) / 60000;

        if (diff <= 15 && diff > 0) {
          if (
            "Notification" in window &&
            Notification.permission === "granted"
          ) {
            new Notification("Meeting Reminder", {
              body: `${meeting.title} with ${meeting.clientName} starts in ${Math.ceil(diff)} minutes.`,
            });
          }

          updateMeeting(meeting._id, {
            reminderSent: true,
          });
        }
      });
    }, 60000);

    return () => clearInterval(interval);
  }, [meetings]);

  useEffect(() => {
    loadMeetingData();
  }, []);

  const addMeeting = async (data) => {
    try {
      const meetingData = {
        ...data,

        duration: Number(data.duration || 30),

        reminderSent: false,

        participants: data.participants || [],

        attachments: data.attachments || [],

        activity: data.activity || [
          {
            action: "Meeting Created",
            date: new Date().toISOString(),
          },
        ],

        mom: data.mom || {
          discussionNotes: "",
          actionItems: [],
          followUpDate: "",
        },
      };

      const newMeeting = await createMeeting(meetingData);

      setMeetings((prev) => [
        newMeeting,
        ...prev,
      ]);

      return newMeeting;
    } catch (error) {
      console.error("Failed to create meeting:", error);
      throw error;
    }
  };


  useEffect(() => {
    if (!("Notification" in window)) return;
    if (Notification.permission === "default") {
      Notification.requestPermission();
    }
    const interval = setInterval(() => {
      const now = new Date();
      meetings.forEach((meeting) => {
        if (
          meeting.status !== "Scheduled" ||
          meeting.reminderSent
        )
          return;
        const meetingTime = new Date(
          `${meeting.date}T${meeting.startTime}`
        );
        const diff =
          (meetingTime.getTime() - now.getTime()) / 60000;
        if (diff <= 15 && diff > 0) {
          if (Notification.permission === "granted") {
            new Notification("Meeting Reminder", {
              body: `${meeting.title} with ${meeting.clientName} starts in ${Math.ceil(diff)} minutes.`,
            });
          }
          addNotification({
            title: "Upcoming Meeting",
            message: `${meeting.title} starts in ${Math.ceil(diff)} minutes.`,
          });
          updateMeeting(meeting._id, {
            reminderSent: true,
          });
        }
      });
    }, 60000);
    return () => clearInterval(interval);
  }, [meetings]);

  const updateMeeting = async (id, data) => {
    try {
      const updatedMeeting = await updateMeetingAPI(
        id,
        data
      );

      setMeetings((prev) =>
        prev.map((item) =>
          item._id === id
            ? updatedMeeting
            : item
        )
      );

      return updatedMeeting;
    } catch (error) {
      console.error("Failed to update meeting:", error);
      throw error;
    }
  };

  const deleteMeeting = async (id) => {
    try {
      await deleteMeetingAPI(id);

      setMeetings((prev) =>
        prev.filter(
          (item) => item._id !== id
        )
      );
    } catch (error) {
      console.error("Failed to delete meeting:", error);
      throw error;
    }
  };



  return (
    <GenericSection
      title="Meetings"
      addLabel="+ Schedule Meeting"
      data={meetings}
      onAdd={addMeeting}
      onUpdate={updateMeeting}
      onDelete={deleteMeeting}
      searchKeys={["clientName", "title", "topic"]}
      statusOptions={STATUS_OPTIONS}
      confirmDeleteLabel="this meeting"
      enableClientImport={true}
      clients={clients}
      rowActions={(item) => (
        <div className="flex gap-2">
          {item.status !== "Completed" && (
            <button
              onClick={() =>
                updateMeeting(item._id, {
                  status: "Completed",
                })
              }
              className="px-3 py-1 rounded-lg bg-green-600 text-white text-xs"
            >
              Complete
            </button>
          )}

          {item.status !== "Cancelled" && (
            <button
              onClick={() =>
                updateMeeting(item._id, {
                  status: "Cancelled",
                })
              }
              className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs"
            >
              Cancel
            </button>
          )}
        </div>
      )}
      columns={[
        { key: "title", label: "Meeting" },
        { key: "clientName", label: "Client" },
        { key: "meetingType", label: "Type" },
        { key: "date", label: "Date" },
        { key: "startTime", label: "Start" },
        { key: "endTime", label: "End" },
        { key: "priority", label: "Priority" },
        { key: "status", label: "Status" },
      ]}
      customPreview={(meeting) => (
        <div className="mx-auto w-full max-w-5xl rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
          {/* ================= HEADER ================= */}
          <div className="border-b border-slate-200 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 px-10 py-8 text-white dark:border-slate-700">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-4xl font-bold tracking-wide">CyberShoora</h1>
                <p className="mt-2 text-blue-100">Meeting Summary Report</p>
                <p className="mt-1 text-sm text-blue-200">Professional Meeting Documentation</p>
              </div>
              <div className="text-right">
                <div className="rounded-xl border border-white/30 bg-white/10 px-5 py-3">
                  <p className="text-xs uppercase tracking-widest">Document</p>
                  <p className="mt-1 text-lg font-semibold">Meeting Report</p>
                </div>
              </div>
            </div>
          </div>
          {/* ================= TITLE ================= */}
          <div className="border-b border-slate-200 px-10 py-8 dark:border-slate-700">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{meeting.title}</h2>
            <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">Client :{" "}
              <span className="font-semibold">{meeting.clientName}</span>
            </p>
          </div>
          {/* ================= INFORMATION ================= */}

          <div className="px-10 py-8">
            <h3 className="mb-6 border-l-4 border-blue-600 pl-3 text-xl font-bold text-slate-900 dark:text-white">Meeting Information</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-black">
                <p className="text-sm text-slate-500">Meeting Type</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{meeting.meetingType}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-black">
                <p className="text-sm text-slate-500">Priority</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{meeting.priority}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-black">
                <p className="text-sm text-slate-500">Date</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{meeting.date}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-black">
                <p className="text-sm text-slate-500">Time</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{meeting.startTime} - {meeting.endTime}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-black">
                <p className="text-sm text-slate-500">Duration</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{meeting.duration} Minutes</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-black">
                <p className="text-sm text-slate-500">Reminder</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{meeting.reminder}</p>
              </div>
            </div>
          </div>
          {/* ================= LOCATION ================= */}
          <div className="px-10 pb-8">
            <h3 className="mb-4 border-l-4 border-blue-600 pl-3 text-xl font-bold text-slate-900 dark:text-white">Meeting Location</h3>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-black">
              <p className="text-slate-700 dark:text-slate-300">{meeting.location || "-"}</p>
            </div>
          </div>
          {/* ================= LINK ================= */}
          <div className="px-10 pb-8">
            <h3 className="mb-4 border-l-4 border-blue-600 pl-3 text-xl font-bold text-slate-900 dark:text-white">Meeting Link</h3>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-black">
              {meeting.meetingLink ? (
                <a
                  href={meeting.meetingLink}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-blue-600 hover:underline dark:text-blue-400"
                >{meeting.meetingLink}</a>
              ) : (
                "-"
              )}
            </div>
          </div>
          {/* ================= AGENDA ================= */}
          <div className="px-10 pb-8">
            <h3 className="mb-4 border-l-4 border-blue-600 pl-3 text-xl font-bold text-slate-900 dark:text-white">Meeting Agenda</h3>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-black">
              <p className="leading-8 text-slate-700 dark:text-slate-300 whitespace-pre-line">{meeting.description || "-"}</p>
            </div>
          </div>
          {/* ================= NOTES ================= */}
          <div className="px-10 pb-8">
            <h3 className="mb-4 border-l-4 border-blue-600 pl-3 text-xl font-bold text-slate-900 dark:text-white">Meeting Notes</h3>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-black">
              <p className="leading-8 text-slate-700 dark:text-slate-300 whitespace-pre-line">{meeting.notes || "-"}</p>
            </div>
          </div>
          {/* ================= MOM ================= */}
          <div className="px-10 pb-8">
            <h3 className="mb-4 border-l-4 border-green-600 pl-3 text-xl font-bold text-slate-900 dark:text-white">Minutes of Meeting (MOM)</h3>
            <div className="rounded-xl border border-green-200 bg-green-50 p-6 dark:border-green-900 dark:bg-green-950/20">
              <p className="leading-8 whitespace-pre-line text-slate-700 dark:text-slate-300">{meeting.mom?.discussionNotes || "-"}</p>
            </div>
          </div>
          {/* ================= ACTION ITEMS ================= */}
          <div className="px-10 pb-8">
            <h3 className="mb-5 border-l-4 border-orange-500 pl-3 text-xl font-bold text-slate-900 dark:text-white">Action Items</h3>
            {meeting.mom?.actionItems?.length ? (
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="min-w-full">
                  <thead className="bg-slate-100 dark:bg-black">
                    <tr>
                      <th className="px-5 py-4 text-left text-sm font-semibold">#</th>
                      <th className="px-5 py-4 text-left text-sm font-semibold">Task</th>
                      <th className="px-5 py-4 text-left text-sm font-semibold">Assigned To</th>
                      <th className="px-5 py-4 text-left text-sm font-semibold">Due Date</th>
                      <th className="px-5 py-4 text-left text-sm font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {meeting.mom.actionItems.map((item, index) => (
                      <tr
                        key={index}
                        className="border-t border-slate-200 dark:border-slate-700"
                      >
                        <td className="px-5 py-4">{index + 1}</td>
                        <td className="px-5 py-4 font-medium">{item.task || "-"}</td>
                        <td className="px-5 py-4">{item.assignedTo || "-"}</td>
                        <td className="px-5 py-4">{item.dueDate || "-"}</td>
                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold
                      ${item.status === "Completed"
                                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                : item.status === "In Progress"
                                  ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                                  : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                              }`}
                          >
                            {item.status || "Pending"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">No Action Items</div>
            )}
          </div>
          {/* ================= FOLLOW UP ================= */}
          <div className="px-10 pb-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-black">
                <p className="text-sm text-slate-500">Follow-up Date</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{meeting.mom?.followUpDate || "-"}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-black">
                <p className="text-sm text-slate-500">Meeting Status</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">{meeting.status}</p>
              </div>
            </div>
          </div>
          {/* ================= FOOTER ================= */}

          <div className="border-t border-slate-200 bg-slate-50 px-10 py-6 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">CyberShoora</h3>
                <p className="text-sm text-slate-500">Generated Meeting Report</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500">Confidential Document</p>
                <p className="text-xs text-slate-400">© CyberShoora</p>
              </div>
            </div>
          </div>
        </div>
      )}
      fields={[
        {
          name: "clientId",
          type: "hidden",
        },

        {
          name: "clientName",
          label: "Client Name",
          type: "text",
          placeholder: "Import client first",
          required: true,
          readOnly: true,
        },

        {
          name: "title",
          label: "Meeting Title",
          required: true,
        },

        {
          name: "description",
          label: "Description / Agenda",
          type: "textarea",
          fullWidth: true,
        },

        {
          name: "meetingType",
          label: "Meeting Type",
          type: "select",
          options: [
            { label: "Online", value: "Online" },
            { label: "Offline", value: "Offline" },
          ],
        },

        {
          name: "meetingLink",
          label: "Meeting Link",
        },

        {
          name: "location",
          label: "Location",
        },

        {
          name: "date",
          label: "Meeting Date",
          type: "date",
          required: true,
        },

        {
          name: "startTime",
          label: "Start Time",
          type: "time",
          required: true,
        },

        {
          name: "endTime",
          label: "End Time",
          type: "time",
          required: true,
        },

        {
          name: "duration",
          label: "Duration (Minutes)",
          type: "number",
        },

        {
          name: "priority",
          label: "Priority",
          type: "select",
          options: [
            { label: "Low", value: "Low" },
            { label: "Medium", value: "Medium" },
            { label: "High", value: "High" },
          ],
        },

        {
          name: "reminder",
          label: "Reminder",
          type: "select",
          options: [
            { label: "None", value: "None" },
            { label: "10 Minutes Before", value: "10 Minutes Before" },
            { label: "30 Minutes Before", value: "30 Minutes Before" },
            { label: "1 Hour Before", value: "1 Hour Before" },
            { label: "1 Day Before", value: "1 Day Before" },
          ],
        },

        {
          name: "notes",
          label: "Meeting Notes",
          type: "textarea",
          fullWidth: true,
        },

        {
          name: "status",
          label: "Status",
          type: "select",
          options: STATUS_OPTIONS,
        }
      ]}
    />
  );
};
