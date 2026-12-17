"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  User,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle,
} from "lucide-react";

// 📌 Regex Patterns
const REGEX_PATTERNS = {
  name: /^[a-zA-Z\s]{2,50}$/, //(2-50 characters)
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, // Standard Email
  phone: /^[6-9]\d{9}$/, // 10 Digit Indian Phone Number
};

export default function ConsultationModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    requirement: "",
  });

  const [errors, setErrors] = useState({});

  // 📌 Field Validation Logic
  const validateField = (name, value) => {
    let errorMsg = "";

    switch (name) {
      case "name":
        if (!value.trim()) {
          errorMsg = "Name is required.";
        } else if (!REGEX_PATTERNS.name.test(value)) {
          errorMsg = "Name must contain only letters (2-50 characters).";
        }
        break;

      case "email":
        if (!value.trim()) {
          errorMsg = "Email address is required.";
        } else if (!REGEX_PATTERNS.email.test(value)) {
          errorMsg = "Please enter a valid email address (e.g., user@example.com).";
        }
        break;

      case "phone":
        if (!value.trim()) {
          errorMsg = "Phone number is required.";
        } else if (!REGEX_PATTERNS.phone.test(value)) {
          errorMsg = "Please enter a valid 10-digit mobile number.";
        }
        break;

      case "requirement":
        if (!value.trim()) {
          errorMsg = "Requirement is required.";
        } else if (value.trim().length < 10) {
          errorMsg = "Must be at least 10 characters long.";
        } else if (value.length > 500) {
          errorMsg = "Maximum 500 characters allowed.";
        }
        break;

      default:
        break;
    }

    return errorMsg;
  };

  // Input change par error real-time update hoga
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    const fieldError = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: fieldError,
    }));
  };

  // Submit par sabhi fields ek sath validate honge
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
  };

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", requirement: "" });
      setErrors({});
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/70 px-5 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.7, y: 80, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.7, y: 80, opacity: 0 }}
            transition={{ duration: 0.4, type: "spring" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-white dark:bg-black p-8 shadow-2xl border border-slate-200 dark:border-slate-700 max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute right-5 top-5 rounded-full bg-slate-100 dark:bg-black text-slate-700 dark:text-slate-200 p-2 transition hover:bg-red-100 dark:hover:bg-red-900/40"
            >
              <X size={22} />
            </button>

            <h2 className="text-3xl font-extrabold text-black dark:text-white">
              Book Your
              <span className="text-blue-600"> Consultation</span>
            </h2>

            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Our expert will contact you shortly.
            </p>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 space-y-4"
                >
                  <InputBox
                    icon={<User />}
                    placeholder="Your Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                  />

                  <InputBox
                    icon={<Mail />}
                    placeholder="Email Address"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                  />

                  <InputBox
                    icon={<Phone />}
                    placeholder="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    error={errors.phone}
                  />

                  <div>
                    <div
                      className={`flex items-start gap-3 rounded-xl border ${errors.requirement
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-700"
                        } bg-white dark:bg-black px-4 py-3 transition-colors`}
                    >
                      <MessageSquare className="mt-1 text-blue-600 dark:text-blue-400 shrink-0" />
                      <textarea
                        rows="3"
                        name="requirement"
                        value={formData.requirement}
                        onChange={handleChange}
                        placeholder="Your Requirement"
                        className="w-full resize-none outline-none bg-transparent text-black dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
                      />
                    </div>
                    {errors.requirement && (
                      <p className="mt-1 text-xs text-red-500 pl-2">
                        {errors.requirement}
                      </p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full rounded-xl bg-blue-600 py-4 font-bold text-white shadow-lg transition-all duration-300 hover:bg-blue-700 hover:shadow-blue-500/30"
                  >
                    Submit Request
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, type: "spring" }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle size={60} className="text-green-600" />
                  </div>
                  <h3 className="mt-8 text-3xl font-extrabold text-black dark:text-white">
                    Consultation
                    <span className="text-green-600"> Successful!</span>
                  </h3>
                  <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
                    Thank you for contacting us. Our expert will call you shortly.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-8 rounded-xl bg-blue-600 px-8 py-3 font-bold text-white transition-all duration-300 hover:bg-blue-700 hover:scale-105 active:scale-95"
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 📌 Helper Component with Error Prop
function InputBox({
  icon,
  placeholder,
  type = "text",
  name,
  value,
  onChange,
  error,
}) {
  return (
    <div>
      <div
        className={`flex items-center gap-3 rounded-xl border ${error
          ? "border-red-500 dark:border-red-500"
          : "border-slate-200 dark:border-slate-700"
          } bg-white dark:bg-black px-4 py-3 transition-colors`}
      >
        <span className="text-blue-600 dark:text-blue-400 shrink-0">
          {icon}
        </span>

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none text-black dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-500 pl-2">{error}</p>}
    </div>
  );
}