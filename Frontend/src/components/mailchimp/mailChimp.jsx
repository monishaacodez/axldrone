"use client";

import { useState } from "react";
import { isValidEmail } from "@/lib/formValidation";
import { parseMailchimpSubscribeUrl } from "@/lib/mailchimp";

/**
 * Footer-styled Mailchimp subscribe form (native POST to list-manage.com).
 *
 * @param {{
 *   subscribeUrl: string;
 *   heading?: string;
 *   emailPlaceholder?: string;
 *   buttonLabel?: string;
 * }} props
 */
export default function MailChimp({
  subscribeUrl = "",
  heading = "",
  emailPlaceholder = "",
  buttonLabel = "Subscribe",
}) {
  const config = parseMailchimpSubscribeUrl(subscribeUrl);
  const [email, setEmail] = useState("");
  const [validationError, setValidationError] = useState("");

  if (!config) return null;

  function handleSubmit(event) {
    const value = email.trim();
    if (!value) {
      event.preventDefault();
      setValidationError("Email is required.");
      return;
    }
    if (!isValidEmail(value)) {
      event.preventDefault();
      setValidationError("Enter a valid email address.");
      return;
    }
    setValidationError("");
  }

  return (
    <div className="newsletter">
      {heading ? <p>{heading}</p> : null}
      <form
        className="newsletter"
        action={config.actionUrl}
        method="post"
        target="_blank"
        rel="noopener noreferrer"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="input-group">
          <input
            type="email"
            name="EMAIL"
            placeholder={emailPlaceholder}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (validationError) setValidationError("");
            }}
            autoComplete="email"
            required
          />
          <button type="submit" name="subscribe" value="Subscribe">
            {buttonLabel}
          </button>
        </div>
        <div
          aria-hidden="true"
          style={{ position: "absolute", left: "-5000px", width: 0, height: 0, overflow: "hidden" }}
        >
          <input type="text" name={config.botFieldName} tabIndex={-1} defaultValue="" />
        </div>
        {validationError ? (
          <p className="newsletter__error" role="alert">
            {validationError}
          </p>
        ) : null}
      </form>
    </div>
  );
}
