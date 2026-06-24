"use client";

import { useRef, useState } from "react";
import ActionButtons from "@/components/UI/ActionButton";
import { validateSupportDownloadPayload } from "@/lib/formValidation";
import "./_support-download-form.scss";

export default function SupportDownloadForm({
  productTitle = "",
  onSubmit,
  formHeading = "",
  formIntro = "",
  nameLabel = "",
  emailLabel = "",
  mobileLabel = "",
  submitButtonText = "",
  isSubmitting = false,
  submittingButtonText = "Submitting…",
  submitError = "",
}) {
  const formRef = useRef(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [validationError, setValidationError] = useState("");

  const hasHeading = Boolean(formHeading?.trim());
  const hasIntro = Boolean(formIntro?.trim());
  const hasSubmit = Boolean(submitButtonText?.trim());
  const hasName = Boolean(nameLabel?.trim());
  const hasEmail = Boolean(emailLabel?.trim());
  const hasMobile = Boolean(mobileLabel?.trim());

  const hasFormFields = hasName || hasEmail || hasMobile || hasSubmit;
  const inlineError = validationError || submitError;

  if (!hasHeading && !hasIntro && !hasFormFields) {
    return null;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const payload = { name, email, mobile, productTitle };
    const nextValidationError = validateSupportDownloadPayload(payload);
    if (nextValidationError) {
      setValidationError(nextValidationError);
      return;
    }

    setValidationError("");

    const result = onSubmit?.(payload);
    if (result && typeof result.then === "function") {
      await result;
    }
  };

  const handleVerifyClick = (event) => {
    if (!event.target.closest(".primary-border-btn")) return;
    event.preventDefault();
    formRef.current?.requestSubmit();
  };

  const handleFieldChange = (setter) => (event) => {
    setter(event.target.value);
    if (validationError) setValidationError("");
  };

  return (
    <div className="support-download-form">
      {hasHeading ? (
        <div className="support-download-form__title">{formHeading}</div>
      ) : null}
      {hasIntro ? <p className="support-download-form__intro">{formIntro}</p> : null}
      {hasFormFields ? (
        <form
          ref={formRef}
          className="support-download-form__fields"
          onSubmit={handleSubmit}
          noValidate
        >
          {hasName ? (
            <label className="support-download-form__field">
              <input
                type="text"
                name="name"
                placeholder={nameLabel}
                aria-label={nameLabel}
                value={name}
                onChange={handleFieldChange(setName)}
                autoComplete="name"
                required
                disabled={isSubmitting}
              />
            </label>
          ) : null}
          {hasEmail ? (
            <label className="support-download-form__field">
              <input
                type="email"
                name="email"
                placeholder={emailLabel}
                aria-label={emailLabel}
                value={email}
                onChange={handleFieldChange(setEmail)}
                autoComplete="email"
                required
                disabled={isSubmitting}
              />
            </label>
          ) : null}
          {hasMobile ? (
            <label className="support-download-form__field">
              <input
                type="tel"
                name="mobile"
                placeholder={mobileLabel}
                aria-label={mobileLabel}
                value={mobile}
                onChange={handleFieldChange(setMobile)}
                autoComplete="tel"
                required
                disabled={isSubmitting}
              />
            </label>
          ) : null}
          {hasSubmit ? (
            <div
              className="support-download-form__actions"
              onClick={handleVerifyClick}
              role="presentation"
            >
              <ActionButtons
                actions={[
                  {
                    type: "border-btn",
                    text: isSubmitting ? submittingButtonText : submitButtonText,
                    link: "#",
                    variant: "orange-border",
                    firstClass: "support-download-form__verify-btn",
                  },
                ]}
              />
            </div>
          ) : null}
          {inlineError ? (
            <p className="support-download-form__error" role="alert">
              {inlineError}
            </p>
          ) : null}
        </form>
      ) : null}
    </div>
  );
}
