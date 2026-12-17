import mongoose from "mongoose";

const SubscriptionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },

    active: {
      type: Boolean,
      default: false,
    },

    plan: {
      type: String,
      enum: [
        "Free",
        "Starter",
        "Professional",
        "Enterprise",
      ],
      default: "Free",
    },

    purchaseDate: {
      type: Date,
      default: null,
    },

    expiryDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Subscription =
  mongoose.models.Subscription ||
  mongoose.model(
    "Subscription",
    SubscriptionSchema
  );

export default Subscription;