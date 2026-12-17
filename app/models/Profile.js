import mongoose from "mongoose";

const ProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },

    name: {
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
    },

    license: {
      type: String,
      default: "",
    },

    designation: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    firmName: {
      type: String,
      default: "",
    },

    firmRegistration: {
      type: String,
      default: "",
    },

    theme: {
      type: String,
      default: "light",
    },

    photo: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Profile =
  mongoose.models.Profile ||
  mongoose.model("Profile", ProfileSchema);

export default Profile;