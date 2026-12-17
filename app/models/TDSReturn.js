import mongoose from "mongoose";

const TDSReturnSchema = new mongoose.Schema(
  {
    // Logged-in user
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Client details
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      default: null,
    },

    clientName: {
      type: String,
      default: "",
    },

    pan: {
      type: String,
      default: "",
    },

    tan: {
      type: String,
      default: "",
    },

    // Return information
    financialYear: {
      type: String,
      default: "",
    },

    quarter: {
      type: String,
      default: "",
    },

    returnType: {
      type: String,
      default: "26Q",
    },

    // Deductor
    deductorName: {
      type: String,
      default: "",
    },

    // Challan details
    challanNo: {
      type: String,
      default: "",
    },

    bsrCode: {
      type: String,
      default: "",
    },

    challanDate: {
      type: String,
      default: "",
    },

    // TDS calculation
    paymentAmount: {
      type: Number,
      default: 0,
    },

    tdsRate: {
      type: Number,
      default: 0,
    },

    tdsAmount: {
      type: Number,
      default: 0,
    },

    // Filing status
    status: {
      type: String,
      default: "Draft",
    },

    dueDate: {
      type: String,
      default: "",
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

export default mongoose.models.TDSReturn ||
  mongoose.model("TDSReturn", TDSReturnSchema);