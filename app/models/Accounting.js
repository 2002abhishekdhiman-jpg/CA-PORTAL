import mongoose from "mongoose";

const AccountingSchema = new mongoose.Schema(
  {
    // Transaction kis logged-in user ki hai
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Imported client information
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

    // Transaction type
    type: {
      type: String,
      enum: ["Income", "Expense"],
      default: "Income",
      required: true,
    },

    // Transaction category
    category: {
      type: String,
      default: "",
      trim: true,
    },

    // Voucher
    voucherType: {
      type: String,
      enum: [
        "Receipt",
        "Payment",
        "Journal",
        "Contra",
        "Sales",
        "Purchase",
      ],
      default: "Receipt",
    },

    // Payment mode
    paymentMode: {
      type: String,
      enum: ["Cash", "Bank", "UPI", "Cheque"],
      default: "Cash",
    },

    // Description
    description: {
      type: String,
      default: "",
      trim: true,
    },

    // Amount
    amount: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Transaction date
    date: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Accounting =
  mongoose.models.Accounting ||
  mongoose.model("Accounting", AccountingSchema);

export default Accounting;