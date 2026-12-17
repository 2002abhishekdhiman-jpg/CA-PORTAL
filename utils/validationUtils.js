export const validateForm = (formData, fields) => {
  for (const field of fields) {
    const value = String(formData[field.name] || "").trim();

    // Required field validation
    if (field.required && !value) {
      alert(`${field.label} is required`);
      return false;
    }

    // Regex validation
    if (field.regex && value && !field.regex.test(value)) {
      alert(field.errorMessage);
      return false;
    }
  }

  return true;
};