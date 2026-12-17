import mongoose from "mongoose";

const ITRReturnSchema = new mongoose.Schema(
  {
    // ITR kis logged-in user ka hai
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Client information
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

    // PAN
    pan: {
      type: String,
      default: "",
      uppercase: true,
      trim: true,
    },

    // Financial Year
    financialYear: {
      type: String,
      default: "",
      trim: true,
    },

    // Assessment Year
    assessmentYear: {
      type: String,
      default: "",
      trim: true,
    },

    // ITR Form
    itrForm: {
      type: String,
      default: "",
      trim: true,
    },

    // Return Type
    returnType: {
      type: String,
      default: "Original",
      trim: true,
    },

    // Filing details
    filingDate: {
      type: String,
      default: "",
    },

    acknowledgementNumber: {
      type: String,
      default: "",
      trim: true,
    },

    // Income / Tax information
    totalIncome: {
      type: Number,
      default: 0,
    },

    taxPayable: {
      type: Number,
      default: 0,
    },

    taxPaid: {
      type: Number,
      default: 0,
    },

    refundAmount: {
      type: Number,
      default: 0,
    },

    // Due date
    dueDate: {
      type: String,
      default: "",
    },

    // Status
    status: {
      type: String,
      default: "Pending",
      trim: true,
    },

    // Reminder
    reminderSent: {
      type: Boolean,
      default: false,
    },

    // Additional notes
    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const ITRReturn =
  mongoose.models.ITRReturn ||
  mongoose.model("ITRReturn", ITRReturnSchema);

export default ITRReturn;