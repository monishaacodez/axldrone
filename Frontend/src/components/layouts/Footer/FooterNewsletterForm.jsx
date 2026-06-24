"use client";

import { useState } from "react";
import MailChimp from "@/components/mailchimp/mailChimp";
import { isValidEmail } from "@/lib/formValidation";
import { parseMailchimpSubscribeUrl } from "@/lib/mailchimp";

/**
 * @param {{
 *   heading: string;
 *   emailPlaceholder: string;
 *   buttonLabel: string;
 *   mailchimpSubscribeUrl?: string;
 * }} props
 */
export default function FooterNewsletterForm({
  heading,
  emailPlaceholder,
  buttonLabel,
  mailchimpSubscribeUrl = "",
}) {
  const mailchimpConfig = parseMailchimpSubscribeUrl(mailchimpSubscribeUrl);

  if (mailchimpConfig) {
    return (
      <MailChimp
        subscribeUrl={mailchimpSubscribeUrl}
        heading={heading}
        emailPlaceholder={emailPlaceholder}
        buttonLabel={buttonLabel}
      />
    );
  }

  const [email, setEmail] = useState("");
  const [validationError, setValidationError] = useState("");
  const configMessage =
    "Add your Mailchimp form action URL in Strapi → Global → Mailchimp subscribe URL.";

  function handleSubmit(event) {
    event.preventDefault();

    const value = email.trim();
    if (!value) {
      setValidationError("Email is required.");
      return;
    }

    if (!isValidEmail(value)) {
      setValidationError("Enter a valid email address.");
      return;
    }

    setValidationError(configMessage);
  }

  return (
    <div className="newsletter">
      <p>{heading}</p>
      <form className="newsletter" onSubmit={handleSubmit} noValidate>
        <div className="input-group">
          <input
            type="email"
            name="email"
            placeholder={emailPlaceholder}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (validationError) setValidationError("");
            }}
            autoComplete="email"
            required
          />
          <button type="submit">{buttonLabel}</button>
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
