import mongoose from "mongoose";

const ClientSchema = new mongoose.Schema(
  {
    // Logged-in user ke saath client link hoga
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    businessName: {
      type: String,
      default: "",
      trim: true,
    },

    businessType: {
      type: String,
      default: "",
      trim: true,
    },

    pan: {
      type: String,
      default: "",
      uppercase: true,
      trim: true,
    },

    gstin: {
      type: String,
      default: "",
      uppercase: true,
      trim: true,
    },

    tan: {
      type: String,
      default: "",
      uppercase: true,
      trim: true,
    },

    aadhaar: {
      type: String,
      default: "",
      trim: true,
    },

    email: {
      type: String,
      default: "",
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    address: {
      type: String,
      default: "",
      trim: true,
    },

    state: {
      type: String,
      default: "",
      trim: true,
    },

    assignedCA: {
      type: String,
      default: "",
      trim: true,
    },

    status: {
      type: String,
      default: "Active",
      trim: true,
    },

    financialYear: {
      type: String,
      default: "",
      trim: true,
    },

    notes: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Client =
  mongoose.models.Client ||
  mongoose.model("Client", ClientSchema);

export default Client;