import mongoose from "mongoose";

const ROCSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      default: null,
    },

    clientName: {
      type: String,
      default: "",
    },

    companyName: {
      type: String,
      default: "",
    },

    cin: {
      type: String,
      default: "",
    },

    financialYear: {
      type: String,
      default: "",
    },

    filingType: {
      type: String,
      default: "",
    },

    formType: {
      type: String,
      default: "",
    },

    dueDate: {
      type: String,
      default: "",
    },

    filingDate: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "In Progress",
        "Filed",
        "Draft",
      ],
      default: "Pending",
    },

    fees: {
      type: Number,
      default: 0,
    },

    penalty: {
      type: Number,
      default: 0,
    },

    remarks: {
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

const ROCModel =
  mongoose.models.ROC || mongoose.model("ROC", ROCSchema);

export default ROCModel;