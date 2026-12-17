import mongoose from "mongoose";

const DocumentSchema = new mongoose.Schema(
  {
    // ==========================================
    // OWNER
    // ==========================================

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
      index: true,
    },

    // ==========================================
    // FILE INFORMATION
    // ==========================================

    name: {
      type: String,
      default: "",
      trim: true,
    },

    originalName: {
      type: String,
      default: "",
      trim: true,
    },

    size: {
      type: Number,
      default: 0,
    },

    fileType: {
      type: String,
      default: "",
      trim: true,
    },

    // ==========================================
    // ACTUAL FILE STORAGE
    // ==========================================

    fileUrl: {
      type: String,
      default: "",
    },

    storageKey: {
      type: String,
      default: "",
    },

    // ==========================================
    // CLIENT
    // ==========================================

    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      default: null,
    },

    clientName: {
      type: String,
      default: "",
      trim: true,
    },

    // ==========================================
    // DOCUMENT DETAILS
    // ==========================================

    category: {
      type: String,
      default: "Other",
    },

    financialYear: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    // ==========================================
    // WORKFLOW
    // ==========================================

    status: {
      type: String,
      default: "Pending",
    },

    version: {
      type: Number,
      default: 1,
    },

    tags: {
      type: [String],
      default: [],
    },

    // ==========================================
    // UPLOAD INFORMATION
    // ==========================================

    uploadedBy: {
      type: String,
      default: "CA",
    },

    uploadedOn: {
      type: String,
      default: "",
    },

    // ==========================================
    // DOCUMENT STATE
    // ==========================================

    isArchived: {
      type: Boolean,
      default: false,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    // ==========================================
    // NOTES
    // ==========================================

    notes: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },

    // ==========================================
    // HISTORY
    // ==========================================

    history: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Document ||
  mongoose.model("Document", DocumentSchema);