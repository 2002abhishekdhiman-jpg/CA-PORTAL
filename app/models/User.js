import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    // =========================
    // BASIC USER INFORMATION
    // =========================
    name: {
      type: String,
      required: [true, "Please provide a name"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Please provide an email"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Please provide a password"],
    },

    // =========================
    // PROFILE PHOTO
    // =========================
    image: {
      type: String,
      default: "",
    },

    // =========================
    // PROFESSIONAL INFORMATION
    // =========================
    phone: {
      type: String,
      default: "",
      trim: true,
    },

    designation: {
      type: String,
      default: "",
      trim: true,
    },

    license: {
      type: String,
      default: "",
      trim: true,
    },

    firmName: {
      type: String,
      default: "",
      trim: true,
    },

    firmRegistration: {
      type: String,
      default: "",
      trim: true,
    },

    address: {
      type: String,
      default: "",
      trim: true,
    },

    // =========================
    // THEME PREFERENCE
    // =========================
    theme: {
      type: String,
      enum: ["light", "dark"],
      default: "light",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.User ||
  mongoose.model("User", UserSchema);