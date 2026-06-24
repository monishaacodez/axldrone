"use client";

import { useEffect, useMemo, useState } from "react";
import {
  isValidEmail,
  isValidPhone,
  validateCareerApplicationPayload,
} from "@/lib/formValidation";
import "./_common-form.scss";

const JOB_FIELDS = [
  { name: "fullName", label: "Full Name *", type: "text", required: true },
  { name: "qualification", label: "Qualification *", type: "text", required: true },
  {
    name: "experience",
    label: "Work Experience (Years) *",
    type: "select",
    required: true,
    options: ["0-1", "1-3", "3-5", "5+"],
  },
  { name: "email", label: "Email *", type: "email", required: true },
  { name: "mobile", label: "Mobile *", type: "tel", required: true },
  { name: "currentCity", label: "Current City", type: "text" },
  { name: "currentCTC", label: "Current CTC (LPA)", type: "text" },
];

const INQUIRY_FIELDS = [
  { name: "fullName", label: "Full Name", type: "text" },
  { name: "designation", label: "Designation", type: "text" },
  { name: "phone", label: "Phone *", type: "tel", required: true },
  { name: "email", label: "Email *", type: "email", required: true },
  { name: "companyName", label: "Company Name", type: "text" },
  {
    name: "country",
    label: "Country",
    type: "select",
    options: ["India", "United States", "United Kingdom", "Other"],
  },
  {
    name: "inquiryType",
    label: "Inquiry Type",
    type: "select",
    options: ["General", "Sales", "Support"],
  },
  { name: "message", label: "Message", type: "textarea" },
];

function buildInitialValues(fields, existing = {}) {
  return fields.reduce((accumulator, field) => {
    accumulator[field.name] = existing[field.name] ?? "";
    return accumulator;
  }, {});
}

export default function CommonForm({
  isOpen,
  onClose,
  variant = "job",
  title,
  jobTitle,
  onSubmit,
  initialValues,
  inline = false,
  showHeader = true,
  isSubmitting = false,
  submitStatus = "idle",
  submitMessage = "",
}) {
  const fields = variant === "inquiry" ? INQUIRY_FIELDS : JOB_FIELDS;
  const initialFormState = useMemo(
    () => buildInitialValues(fields, initialValues),
    // fields is stable (derived from variant constants); re-run when variant or initialValues change
    [variant, initialValues]
  );

  const [values, setValues] = useState(initialFormState);
  const [resumeName, setResumeName] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [consent, setConsent] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [validationError, setValidationError] = useState("");

  const heading = title || (variant === "inquiry" ? "Send an Enquiry" : "Apply for:");

  function resetForm() {
    setValues(initialFormState);
    setResumeName("");
    setResumeFile(null);
    setConsent(false);
    setFormKey((current) => current + 1);
  }

  function validateForm() {
    for (const field of fields) {
      if (!field.required) continue;
      const value = values[field.name];
      if (!String(value ?? "").trim()) {
        return `${field.label.replace(/\s*\*$/, "")} is required.`;
      }
    }

    if (variant === "job") {
      const careerError = validateCareerApplicationPayload({
        ...values,
        consent,
        resumeFile,
      });
      if (careerError) return careerError;
    }

    if (variant === "inquiry") {
      if (!isValidEmail(values.email)) {
        return "Enter a valid email address.";
      }
      if (!isValidPhone(values.phone)) {
        return "Phone must be 8–15 digits.";
      }
      if (!consent) {
        return "Please accept the privacy consent to continue.";
      }
    }

    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const validationError = validateForm();
    if (validationError) {
      setValidationError(validationError);
      return;
    }

    setValidationError("");

    const payload = {
      ...values,
      resume: resumeName,
      resumeFile,
      consent,
      variant,
    };

    if (!onSubmit) return;

    const result = onSubmit(payload);
    if (result && typeof result.then === "function") {
      await result;
    }
  }

  useEffect(() => {
    if (submitStatus !== "success") return;
    resetForm();
  }, [submitStatus]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    setResumeFile(file || null);
    setResumeName(file?.name || "");
  }

  function renderStatusMessage() {
    if (submitStatus === "success" && submitMessage) {
      return (
        <p className="common-form-status success" role="status">
          {submitMessage}
        </p>
      );
    }

    const message =
      validationError || (submitStatus === "error" ? submitMessage : "");
    if (!message) return null;

    return (
      <p className="common-form-status error" role="status">
        {message}
      </p>
    );
  }

  function renderSubmitButton() {
    return (
      <button
        type="submit"
        className="primary-border-btn orange-border"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        <span>{isSubmitting ? "Submitting…" : "Submit"}</span>
      </button>
    );
  }

  useEffect(() => {
    if (!isOpen) return;
    setValues(initialFormState);
    setResumeName("");
    setResumeFile(null);
    setConsent(false);
  }, [isOpen, initialFormState]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Inline mode: render panel form directly (used on contact page)
  if (inline) {
    return (
      <div className={`common-form-panel ${variant}`} role="region" aria-label={heading}>
        {showHeader ? (
          <div className="common-form-header">
            <p className="common-form-kicker">{heading}</p>
            {variant === "job" ? <h2>{jobTitle}</h2> : <h2>Contact us</h2>}
          </div>
        ) : null}
        <form className="common-form" onSubmit={handleSubmit} noValidate key={formKey}>
          <div className="common-form-fields">
            {fields.map((field) => (
              <div className="common-form-row" key={field.name}>
                {field.type === "textarea" ? (
                  <textarea
                    name={field.name}
                    placeholder={field.label}
                    value={values[field.name]}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                ) : field.type === "select" ? (
                  <select
                    name={field.name}
                    value={values[field.name]}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  >
                    <option value="">{field.label}</option>
                    {(field.options || []).map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    name={field.name}
                    type={field.type}
                    placeholder={field.label}
                    value={values[field.name]}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                )}
              </div>
            ))}

            {variant === "job" ? (
              <div className="common-form-row file-row">
                <label className="resume-upload">
                  <span>Upload Resume</span>
                  <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} disabled={isSubmitting} />
                </label>
                <span className="resume-name">{resumeName || "No file chosen"}</span>
              </div>
            ) : null}

            <label className="consent-row">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                disabled={isSubmitting}
              />
              <span>
                I consent to the use and processing of my personal data in accordance with the Terms of Service and Privacy Policy.
              </span>
            </label>

            {renderStatusMessage()}
            {renderSubmitButton()}
          </div>
        </form>
      </div>
    );
  }

  // Render modal into document.body so it isn't clipped by parent containers
  if (!isOpen) return null;

  const modal = (
    <div className="common-form-overlay" role="presentation" onMouseDown={onClose}>
      <div
        className={`common-form-shell ${variant}`}
        role="dialog"
        aria-modal="true"
        aria-label={heading}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button type="button" className="common-form-close" aria-label="Close form" onClick={onClose}>
          ×
        </button>

        {showHeader ? (
          <div className="common-form-header">
            <p className="common-form-kicker">{heading}</p>
            {variant === "job" ? <h2>{jobTitle}</h2> : <h2>Contact us</h2>}
          </div>
        ) : null}

        <form className="common-form" onSubmit={handleSubmit} noValidate key={formKey}>
          <div className="common-form-fields">
            {fields.map((field) => (
              <div className="common-form-row" key={field.name}>
                {field.type === "textarea" ? (
                  <textarea
                    name={field.name}
                    placeholder={field.label}
                    value={values[field.name]}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                ) : field.type === "select" ? (
                  <select
                    name={field.name}
                    value={values[field.name]}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  >
                    <option value="">{field.label}</option>
                    {(field.options || []).map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    name={field.name}
                    type={field.type}
                    placeholder={field.label}
                    value={values[field.name]}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                )}
              </div>
            ))}

            {variant === "job" ? (
              <div className="common-form-row file-row">
                <label className="resume-upload">
                  <span>Upload Resume</span>
                  <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} disabled={isSubmitting} />
                </label>
                <span className="resume-name">{resumeName || ""}</span>
              </div>
            ) : null}

            <label className="consent-row">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                disabled={isSubmitting}
              />
              <span>
                I consent to the use and processing of my personal data in accordance with the Terms of Service and Privacy Policy.
              </span>
            </label>

            {renderStatusMessage()}
            {renderSubmitButton()}
          </div>
        </form>
      </div>
    </div>
  );

  if (typeof document !== 'undefined' && document.body) {
    const { createPortal } = require('react-dom');
    return createPortal(modal, document.body);
  }
  return modal;
}
