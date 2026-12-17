import mongoose from "mongoose";

const GSTReturnSchema = new mongoose.Schema(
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

    gstin: {
      type: String,
      default: "",
    },

    financialYear: {
      type: String,
      default: "",
    },

    returnPeriod: {
      type: String,
      default: "",
    },

    returnType: {
      type: String,
      default: "GSTR-1",
    },

    taxableValue: {
      type: Number,
      default: 0,
    },

    cgst: {
      type: Number,
      default: 0,
    },

    sgst: {
      type: Number,
      default: 0,
    },

    igst: {
      type: Number,
      default: 0,
    },

    totalTax: {
      type: Number,
      default: 0,
    },

    dueDate: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      default: "Pending",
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

export default mongoose.models.GSTReturn ||
  mongoose.model("GSTReturn", GSTReturnSchema);