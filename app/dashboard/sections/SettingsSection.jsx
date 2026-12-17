"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Moon,
  Save,
  Sun,
  Lock,
  Camera,
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Eye,
  X,
} from "lucide-react";

import { useTheme } from "@/app/context/ThemeContext";

/* =========================================================
   PROFILE FIELDS
========================================================= */

const FIELDS = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    disabled: true,
  },
  {
    name: "phone",
    label: "Phone",
    type: "text",
  },
  {
    name: "designation",
    label: "Designation",
    type: "text",
  },
  {
    name: "license",
    label: "License Number",
    type: "text",
  },
  {
    name: "firmName",
    label: "Firm Name",
    type: "text",
  },
  {
    name: "firmRegistration",
    label: "Firm Registration No.",
    type: "text",
  },
  {
    name: "address",
    label: "Address",
    type: "text",
    fullWidth: true,
  },
];

/* =========================================================
   DEFAULT PROFILE
========================================================= */

const DEFAULT_PROFILE = {
  name: "",
  email: "",
  phone: "",
  designation: "",
  license: "",
  firmName: "",
  firmRegistration: "",
  address: "",
  theme: "light",
  photo: "",
};

/* =========================================================
   DEFAULT SUBSCRIPTION
========================================================= */

const DEFAULT_SUBSCRIPTION = {
  active: false,
  plan: "Free",
  status: "Inactive",
  startDate: null,
  purchaseDate: null,
  expiryDate: null,
};

/* =========================================================
   API HELPER
========================================================= */

const fetchAPI = async (url, options = {}) => {
  const response = await fetch(url, {
    credentials: "include",
    cache: "no-store",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  let result = null;

  try {
    result = await response.json();
  } catch {
    result = null;
  }

  if (!response.ok) {
    throw new Error(
      result?.message ||
      result?.error ||
      `Request failed: ${response.status}`
    );
  }

  return result;
};

/* =========================================================
   NORMALIZE PROFILE RESPONSE
========================================================= */

const normalizeProfile = (result) => {
  const data =
    result?.data ||
    result?.profile ||
    result?.user ||
    result ||
    {};

  return {
    ...DEFAULT_PROFILE,
    ...data,
  };
};

/* =========================================================
   NORMALIZE SUBSCRIPTION RESPONSE
========================================================= */

const normalizeSubscription = (result) => {
  const data =
    result?.data ||
    result?.subscription ||
    result ||
    {};

  return {
    ...DEFAULT_SUBSCRIPTION,
    ...data,
  };
};

/* =========================================================
   DATE FORMATTER
========================================================= */

const formatDate = (value) => {
  if (!value) return "-";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/* =========================================================
   SETTINGS SECTION
========================================================= */

export const SettingsSection = ({
  profile: parentProfile,
  updateProfile: parentUpdateProfile,
  subscription: parentSubscription,
  activateSubscription,
  onUpgrade,
}) => {
  const { darkMode, toggleTheme } = useTheme();

  /* =======================================================
     STATE
  ======================================================= */

  const [profile, setProfile] =
    useState(DEFAULT_PROFILE);

  const [form, setForm] =
    useState(DEFAULT_PROFILE);

  const [subscription, setSubscription] =
    useState(DEFAULT_SUBSCRIPTION);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [savingProfile, setSavingProfile] =
    useState(false);

  const [saved, setSaved] =
    useState(false);

  const [error, setError] =
    useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

  const [previewOpen, setPreviewOpen] =
    useState(false);

  const [passwordData, setPasswordData] =
    useState({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

  const [passwordLoading, setPasswordLoading] =
    useState(false);

  const [passwordMessage, setPasswordMessage] =
    useState("");

  const [passwordError, setPasswordError] =
    useState("");

  /* =======================================================
     LOAD PROFILE
  ======================================================= */

  const loadProfile = async () => {
    const result = await fetchAPI("/api/profile");

    const normalized = normalizeProfile(result);

    setProfile(normalized);
    setForm(normalized);

    return normalized;
  };

  /* =======================================================
     LOAD SUBSCRIPTION
  ======================================================= */

  const loadSubscription = async () => {
    const result = await fetchAPI(
      "/api/subscription"
    );

    const normalized =
      normalizeSubscription(result);

    setSubscription(normalized);

    return normalized;
  };

  /* =======================================================
     LOAD ALL SETTINGS DATA
  ======================================================= */

  const loadSettings = async (
    showRefresh = false
  ) => {
    try {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const [profileResult, subscriptionResult] =
        await Promise.allSettled([
          loadProfile(),
          loadSubscription(),
        ]);

      const errors = [];

      if (
        profileResult.status === "rejected"
      ) {
        console.error(
          "Profile loading error:",
          profileResult.reason
        );

        errors.push(
          profileResult.reason?.message ||
          "Failed to load profile"
        );
      }

      if (
        subscriptionResult.status ===
        "rejected"
      ) {
        console.error(
          "Subscription loading error:",
          subscriptionResult.reason
        );

        errors.push(
          subscriptionResult.reason?.message ||
          "Failed to load subscription"
        );
      }

      if (errors.length > 0) {
        setError(errors.join(" | "));
      }
    } catch (err) {
      console.error(
        "Settings loading error:",
        err
      );

      setError(
        err?.message ||
        "Failed to load settings."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  /* =======================================================
     INITIAL LOAD
  ======================================================= */

  useEffect(() => {
    loadSettings(false);
  }, []);

  /* =======================================================
     SYNC PARENT PROFILE
     
     Parent props are only used as fallback / initial
     compatibility. Database remains the source of truth.
  ======================================================= */

  useEffect(() => {
    if (
      parentProfile &&
      Object.keys(parentProfile).length > 0 &&
      !profile.email
    ) {
      const normalized = {
        ...DEFAULT_PROFILE,
        ...parentProfile,
      };

      setProfile(normalized);
      setForm(normalized);
    }
  }, [parentProfile]);

  /* =======================================================
     SYNC PARENT SUBSCRIPTION
  ======================================================= */

  useEffect(() => {
    if (
      parentSubscription &&
      Object.keys(parentSubscription).length > 0 &&
      subscription.plan === "Free"
    ) {
      setSubscription({
        ...DEFAULT_SUBSCRIPTION,
        ...parentSubscription,
      });
    }
  }, [parentSubscription]);

  /* =======================================================
     FORM CHANGE
  ======================================================= */

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSaved(false);
    setSuccessMessage("");
    setError("");
  };

  /* =======================================================
     PHOTO UPLOAD
     
     Photo is converted to base64 and stored in profile.photo.
     Your profile API/model must allow this field.
  ======================================================= */

  const handlePhotoUpload = (event) => {
    const file =
      event.target.files?.[0];

    if (!file) return;

    /* Basic validation */

    if (!file.type.startsWith("image/")) {
      setError(
        "Please select a valid image file."
      );
      return;
    }

    /* 2MB limit */

    if (file.size > 2 * 1024 * 1024) {
      setError(
        "Profile image must be smaller than 2MB."
      );
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const photo =
        reader.result;

      setForm((prev) => ({
        ...prev,
        photo,
      }));

      setSaved(false);
      setSuccessMessage("");
      setError("");
    };

    reader.onerror = () => {
      setError(
        "Failed to read profile image."
      );
    };

    reader.readAsDataURL(file);
  };

  /* =======================================================
     SAVE PROFILE
  ======================================================= */

  const handleSaveProfile = async () => {
    try {
      setSavingProfile(true);
      setSaved(false);
      setSuccessMessage("");
      setError("");

      const payload = {
        name: form.name || "",
        phone: form.phone || "",
        designation:
          form.designation || "",
        license:
          form.license || "",
        firmName:
          form.firmName || "",
        firmRegistration:
          form.firmRegistration || "",
        address:
          form.address || "",
        photo:
          form.photo || "",
        theme:
          form.theme ||
          (darkMode ? "dark" : "light"),
      };

      /*
       * Email intentionally not updated from frontend
       * because it is the login identity.
       */

      const result = await fetchAPI(
        "/api/profile",
        {
          method: "PUT",
          body: JSON.stringify(payload),
        }
      );

      const updatedProfile =
        normalizeProfile(result);

      setProfile(updatedProfile);
      setForm(updatedProfile);

      /*
       * Keep parent state compatible if parent
       * still passes updateProfile.
       */

      if (
        typeof parentUpdateProfile ===
        "function"
      ) {
        try {
          await parentUpdateProfile(
            updatedProfile
          );
        } catch (parentError) {
          console.warn(
            "Parent profile sync failed:",
            parentError
          );
        }
      }

      setSaved(true);

      setSuccessMessage(
        "Profile updated successfully."
      );

      setTimeout(() => {
        setSaved(false);
      }, 3000);
    } catch (err) {
      console.error(
        "Profile update error:",
        err
      );

      setError(
        err?.message ||
        "Failed to update profile."
      );
    } finally {
      setSavingProfile(false);
    }
  };

  /* =======================================================
     THEME CHANGE
     
     Theme is saved in DB as well.
  ======================================================= */

  const handleThemeChange = async () => {
    try {
      // Current mode ke opposite theme
      const nextTheme = darkMode ? "light" : "dark";

      console.log("Theme changing:", {
        darkMode,
        nextTheme,
      });

      // UI immediately update
      toggleTheme();

      // Update local form
      setForm((prev) => ({
        ...prev,
        theme: nextTheme,
      }));

      // Save theme to database
      await fetchAPI("/api/profile", {
        method: "PUT",
        body: JSON.stringify({
          theme: nextTheme,
        }),
      });

      // Update local profile
      setProfile((prev) => ({
        ...prev,
        theme: nextTheme,
      }));

      setSuccessMessage(`Theme changed to ${nextTheme}.`);

      setTimeout(() => {
        setSuccessMessage("");
      }, 2000);
    } catch (err) {
      console.error("Theme update error:", err);

      setError(
        err?.message || "Failed to save theme."
      );
    }
  };
  /* =======================================================
     CHANGE PASSWORD
     
     IMPORTANT:
     Password is NEVER stored in localStorage.
     It is sent to backend API.
  ======================================================= */

  const handlePasswordUpdate = async (
    event
  ) => {
    event.preventDefault();

    setPasswordMessage("");
    setPasswordError("");

    const currentPassword =
      passwordData.currentPassword.trim();

    const newPassword =
      passwordData.newPassword;

    const confirmPassword =
      passwordData.confirmPassword;

    if (!currentPassword) {
      setPasswordError(
        "Please enter your current password."
      );
      return;
    }

    if (!newPassword) {
      setPasswordError(
        "Please enter a new password."
      );
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError(
        "Password must be minimum 6 characters."
      );
      return;
    }

    if (
      newPassword !==
      confirmPassword
    ) {
      setPasswordError(
        "New password and confirm password do not match."
      );
      return;
    }

    if (
      currentPassword ===
      newPassword
    ) {
      setPasswordError(
        "New password must be different from current password."
      );
      return;
    }

    try {
      setPasswordLoading(true);

      const result = await fetchAPI(
        "/api/auth/change-password",
        {
          method: "PUT",
          body: JSON.stringify({
            currentPassword,
            newPassword,
          }),
        }
      );

      setPasswordMessage(
        result?.message ||
        "Password updated successfully."
      );

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      console.error(
        "Password update error:",
        err
      );

      setPasswordError(
        err?.message ||
        "Failed to update password."
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  /* =======================================================
     LOADING
  ======================================================= */

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-[400px] flex items-center justify-center"
      >
        <div className="flex flex-col items-center gap-4">
          <RefreshCw
            size={36}
            className="animate-spin text-blue-600"
          />

          <p className="text-slate-500 dark:text-slate-400">
            Loading settings...
          </p>
        </div>
      </motion.div>
    );
  }

  /* =======================================================
     MAIN UI
  ======================================================= */

  return (
    <>
      {/* ===================================================
          PHOTO PREVIEW
      =================================================== */}

      <AnimatePresence>
        {previewOpen &&
          form.photo && (
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() =>
                setPreviewOpen(false)
              }
            >
              <motion.div
                initial={{
                  scale: 0.7,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                exit={{
                  scale: 0.7,
                  opacity: 0,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="relative max-w-[90vw] max-h-[90vh]"
                onClick={(e) =>
                  e.stopPropagation()
                }
              >
                <button
                  type="button"
                  onClick={() =>
                    setPreviewOpen(false)
                  }
                  className="absolute -top-3 -right-3 z-10 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:bg-slate-200"
                >
                  <X size={20} />
                </button>

                <img
                  src={form.photo}
                  alt="Profile Preview"
                  className="max-h-[90vh] max-w-[90vw] rounded-2xl shadow-2xl object-contain border border-slate-700"
                />
              </motion.div>
            </motion.div>
          )}
      </AnimatePresence>

      <div className="space-y-6">
        {/* =================================================
            ERROR
        ================================================= */}

        {error && (
          <div className="flex items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 dark:bg-red-950/30 dark:border-red-900 p-4">
            <div className="flex gap-3">
              <AlertCircle
                size={20}
                className="text-red-600 shrink-0 mt-0.5"
              />

              <p className="text-sm text-red-700 dark:text-red-300">
                {error}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setError("")
              }
              className="text-red-600 hover:text-red-800"
            >
              <X size={18} />
            </button>
          </div>
        )}

        {/* =================================================
            SUCCESS
        ================================================= */}

        {successMessage && (
          <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 dark:bg-green-950/30 dark:border-green-900 p-4">
            <CheckCircle2
              size={20}
              className="text-green-600"
            />

            <p className="text-sm font-medium text-green-700 dark:text-green-300">
              {successMessage}
            </p>
          </div>
        )}

        {/* =================================================
            SUBSCRIPTION
        ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-black p-6 shadow-lg"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Subscription
              </h3>

              <p className="text-slate-500 dark:text-slate-400 mt-1">
                Manage your current subscription
                plan.
              </p>
            </div>

            {typeof onUpgrade ===
              "function" && (
                <button
                  type="button"
                  onClick={onUpgrade}
                  className="rounded-xl bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-white font-medium transition"
                >
                  Upgrade Plan
                </button>
              )}
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* PLAN */}

            <div className="rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Current Plan
              </p>

              <h2 className="text-2xl font-bold text-blue-600 mt-1">
                {subscription.plan ||
                  "Free"}
              </h2>
            </div>

            {/* STATUS */}

            <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Status
              </p>

              <div className="mt-2">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${subscription.active ||
                    String(
                      subscription.status ||
                      ""
                    ).toLowerCase() ===
                    "active"
                    ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                    : "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                >
                  {subscription.status ||
                    (subscription.active
                      ? "Active"
                      : "Inactive")}
                </span>
              </div>
            </div>

            {/* START DATE */}

            <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Purchase / Start Date
              </p>

              <p className="font-semibold text-slate-900 dark:text-white mt-2">
                {formatDate(
                  subscription.startDate ||
                  subscription.purchaseDate
                )}
              </p>
            </div>

            {/* EXPIRY */}

            <div className="rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Expiry Date
              </p>

              <p className="font-semibold text-slate-900 dark:text-white mt-2">
                {formatDate(
                  subscription.expiryDate
                )}
              </p>
            </div>
          </div>
        </motion.div>

        {/* =================================================
            SETTINGS CONTAINER
        ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="bg-white dark:bg-black rounded-2xl p-6 shadow-lg border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold">
                Settings
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Manage your profile, security
                and appearance.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                loadSettings(true)
              }
              disabled={refreshing}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition disabled:opacity-60"
            >
              <RefreshCw
                size={16}
                className={
                  refreshing
                    ? "animate-spin"
                    : ""
                }
              />

              {refreshing
                ? "Refreshing..."
                : "Refresh"}
            </button>
          </div>

          {/* ===============================================
              PROFILE SECTION
          =============================================== */}

          <div className="mb-8 border-b border-slate-200 dark:border-slate-700 pb-8">
            <h3 className="text-lg font-bold mb-5">
              Profile Information
            </h3>

            {/* PROFILE PHOTO */}

            <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-7">
              <div className="relative group w-fit">
                <button
                  type="button"
                  onClick={() =>
                    form.photo &&
                    setPreviewOpen(true)
                  }
                  className="block"
                >
                  {form.photo ? (
                    <img
                      src={form.photo}
                      alt="Profile"
                      className="w-24 h-24 rounded-full object-cover ring-2 ring-slate-200 dark:ring-slate-700"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold shadow-sm">
                      {form.name
                        ?.charAt(0)
                        ?.toUpperCase() ||
                        "C"}
                    </div>
                  )}
                </button>

                <label className="absolute bottom-0 right-0 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 p-2.5 rounded-full cursor-pointer shadow-md border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors">
                  <Camera size={17} />

                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={
                      handlePhotoUpload
                    }
                  />
                </label>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xl">
                  {form.name ||
                    "Your Name"}
                </h4>

                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {form.designation ||
                    "Designation not set"}
                </p>

                <p className="text-xs text-slate-400 mt-2">
                  Click the camera icon to
                  change profile photo.
                </p>
              </div>
            </div>

            {/* PROFILE FIELDS */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {FIELDS.map((field) => (
                <div
                  key={field.name}
                  className={
                    field.fullWidth
                      ? "md:col-span-2"
                      : ""
                  }
                >
                  <label className="block mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {field.label}
                  </label>

                  <input
                    type={
                      field.type ||
                      "text"
                    }
                    disabled={
                      field.disabled
                    }
                    value={
                      form[
                      field.name
                      ] || ""
                    }
                    onChange={(e) =>
                      handleChange(
                        field.name,
                        e.target.value
                      )
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  />
                </div>
              ))}
            </div>

            {/* SAVE */}

            <button
              type="button"
              onClick={
                handleSaveProfile
              }
              disabled={savingProfile}
              className="mt-6 flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-colors shadow-sm"
            >
              {savingProfile ? (
                <RefreshCw
                  size={18}
                  className="animate-spin"
                />
              ) : (
                <Save size={18} />
              )}

              {savingProfile
                ? "Saving..."
                : "Save Profile"}
            </button>

            {saved && (
              <p className="flex items-center gap-2 text-green-600 dark:text-green-400 text-sm font-medium mt-3">
                <CheckCircle2
                  size={16}
                />
                Profile Updated
                Successfully
              </p>
            )}
          </div>

          {/* ===============================================
              APPEARANCE
          =============================================== */}

          <div className="mb-8 border-b border-slate-200 dark:border-slate-700 pb-8">
            <h3 className="text-lg font-bold mb-2">
              Appearance
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
              Your theme preference is also
              saved to your profile.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              {/* LIGHT */}

              <button
                type="button"
                onClick={() => {
                  if (darkMode) {
                    handleThemeChange();
                  }
                }}
                className={`flex-1 flex items-center gap-4 p-4 rounded-xl border transition ${!darkMode
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                  : "border-slate-200 dark:border-slate-700"
                  }`}
              >
                <div className="w-11 h-11 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Sun
                    size={21}
                    className="text-yellow-600"
                  />
                </div>

                <div className="text-left">
                  <p className="font-semibold">
                    Light Mode
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Use light appearance
                  </p>
                </div>

                {!darkMode && (
                  <CheckCircle2
                    size={20}
                    className="ml-auto text-blue-600"
                  />
                )}
              </button>

              {/* DARK */}

              <button
                type="button"
                onClick={() => {
                  if (!darkMode) {
                    handleThemeChange();
                  }
                }}
                className={`flex-1 flex items-center gap-4 p-4 rounded-xl border transition ${darkMode
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                  : "border-slate-200 dark:border-slate-700"
                  }`}
              >
                <div className="w-11 h-11 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                  <Moon
                    size={21}
                    className="text-slate-700 dark:text-slate-200"
                  />
                </div>

                <div className="text-left">
                  <p className="font-semibold">
                    Dark Mode
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Use dark appearance
                  </p>
                </div>

                {darkMode && (
                  <CheckCircle2
                    size={20}
                    className="ml-auto text-blue-600"
                  />
                )}
              </button>
            </div>
          </div>

          {/* ===============================================
              SECURITY
          =============================================== */}

          <div>
            <div className="flex items-center gap-3 mb-2">
              <ShieldCheck
                size={22}
                className="text-blue-600"
              />

              <h3 className="text-lg font-bold">
                Security
              </h3>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
              Change your account password
              securely.
            </p>

            <form
              onSubmit={
                handlePasswordUpdate
              }
              className="space-y-4 max-w-xl"
            >
              {/* CURRENT PASSWORD */}

              <div>
                <label className="block mb-2 text-sm font-semibold">
                  Current Password
                </label>

                <input
                  type="password"
                  autoComplete="current-password"
                  placeholder="Current Password"
                  value={
                    passwordData.currentPassword
                  }
                  onChange={(e) =>
                    setPasswordData(
                      (prev) => ({
                        ...prev,
                        currentPassword:
                          e.target.value,
                      })
                    )
                  }
                  className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                />
              </div>

              {/* NEW PASSWORD */}

              <div>
                <label className="block mb-2 text-sm font-semibold">
                  New Password
                </label>

                <input
                  type="password"
                  autoComplete="new-password"
                  placeholder="New Password"
                  value={
                    passwordData.newPassword
                  }
                  onChange={(e) =>
                    setPasswordData(
                      (prev) => ({
                        ...prev,
                        newPassword:
                          e.target.value,
                      })
                    )
                  }
                  className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                />
              </div>

              {/* CONFIRM PASSWORD */}

              <div>
                <label className="block mb-2 text-sm font-semibold">
                  Confirm New Password
                </label>

                <input
                  type="password"
                  autoComplete="new-password"
                  placeholder="Confirm New Password"
                  value={
                    passwordData.confirmPassword
                  }
                  onChange={(e) =>
                    setPasswordData(
                      (prev) => ({
                        ...prev,
                        confirmPassword:
                          e.target.value,
                      })
                    )
                  }
                  className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                />
              </div>

              {/* PASSWORD ERROR */}

              {passwordError && (
                <div className="flex items-center gap-2 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 p-3">
                  <AlertCircle
                    size={17}
                    className="text-red-600 shrink-0"
                  />

                  <p className="text-sm text-red-700 dark:text-red-300">
                    {passwordError}
                  </p>
                </div>
              )}

              {/* PASSWORD SUCCESS */}

              {passwordMessage && (
                <div className="flex items-center gap-2 rounded-xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900 p-3">
                  <CheckCircle2
                    size={17}
                    className="text-green-600 shrink-0"
                  />

                  <p className="text-sm text-green-700 dark:text-green-300">
                    {passwordMessage}
                  </p>
                </div>
              )}

              {/* UPDATE PASSWORD */}

              <button
                type="submit"
                disabled={
                  passwordLoading
                }
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-colors shadow-sm"
              >
                {passwordLoading ? (
                  <RefreshCw
                    size={18}
                    className="animate-spin"
                  />
                ) : (
                  <Lock size={18} />
                )}

                {passwordLoading
                  ? "Updating..."
                  : "Update Password"}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SettingsSection;