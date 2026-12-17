import mongoose from "mongoose";

const MeetingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      default: null,
    },

    clientName: {
      type: String,
      default: "",
    },

    title: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    meetingType: {
      type: String,
      default: "Online",
    },

    meetingLink: {
      type: String,
      default: "",
    },

    location: {
      type: String,
      default: "",
    },

    date: {
      type: String,
      default: "",
    },

    startTime: {
      type: String,
      default: "",
    },

    endTime: {
      type: String,
      default: "",
    },

    duration: {
      type: Number,
      default: 30,
    },

    priority: {
      type: String,
      default: "Medium",
    },

    reminder: {
      type: String,
      default: "30 Minutes Before",
    },

    participants: {
      type: Array,
      default: [],
    },

    attachments: {
      type: Array,
      default: [],
    },

    notes: {
      type: String,
      default: "",
    },

    activity: {
      type: Array,
      default: [],
    },

    mom: {
      discussionNotes: {
        type: String,
        default: "",
      },

      actionItems: {
        type: Array,
        default: [],
      },

      followUpDate: {
        type: String,
        default: "",
      },
    },

    status: {
      type: String,
      default: "Scheduled",
    },

    reminderSent: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Meeting ||
  mongoose.model("Meeting", MeetingSchema);