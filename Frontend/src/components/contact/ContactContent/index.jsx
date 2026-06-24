"use client";

import { useCallback, useState } from "react";
import CommonForm from "@/components/forms/CommonForm";
import { getClientPageUrl } from "@/lib/getClientPageUrl";
import {
  FORM_SOURCE_CONTACT_PAGE,
  submitContactInquiry,
} from "@/lib/submitContactInquiry";
import "./_contact-content.scss";

function InfoItem({ item, mapLink, mapLinkText }) {
  if (!item?.title) return null;

  const iconClass =
    item.itemType === "phone" ? "phone" : item.itemType === "email" ? "mail" : "marker";

  const showMapLink =
    item.itemType === "address" && (mapLink || mapLinkText);

  return (
    <div className="contact-item">
      <div className="contact-item-header">
        <div className={`icon ${iconClass}`} />
        <h4>{item.title}</h4>
      </div>
      <div>
        {item.itemType === "address" && item.lines?.length ? (
          <p>
            {item.lines.map((line, index) => (
              <span key={`${item.title}-line-${index}`}>
                {index > 0 ? <br /> : null}
                {index >= 2 ? <span>{line}</span> : line}
              </span>
            ))}
          </p>
        ) : null}

        {item.itemType === "phone" && (item.linkText || item.linkValue) ? (
          <a href={`tel:${item.linkValue || item.linkText}`}>
            {item.linkText || item.linkValue}
          </a>
        ) : null}

        {item.itemType === "email" && (item.linkText || item.linkValue) ? (
          <a href={`mailto:${item.linkValue || item.linkText}`}>
            {item.linkText || item.linkValue}
          </a>
        ) : null}

        {showMapLink && mapLink ? (
          <a className="primary-action-link" href={mapLink} target="_blank" rel="noreferrer">
            {mapLinkText || "View On Map"}
          </a>
        ) : showMapLink && mapLinkText ? (
          <span className="primary-action-link">{mapLinkText}</span>
        ) : null}
      </div>
    </div>
  );
}

export default function ContactContent({
  heading,
  subheading,
  mapLink,
  mapLinkText,
  infoItems = [],
}) {
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });

  const handleSubmit = useCallback(async (formData) => {
    if (!formData.phone?.trim() || !formData.email?.trim()) {
      setSubmitState({
        status: "error",
        message: "Phone and email are required.",
      });
      return;
    }

    if (!formData.consent) {
      setSubmitState({
        status: "error",
        message: "Please accept the privacy consent to continue.",
      });
      return;
    }

    setSubmitState({ status: "submitting", message: "" });

    const result = await submitContactInquiry({
      ...formData,
      sourcePageUrl: getClientPageUrl(),
      formSource: FORM_SOURCE_CONTACT_PAGE,
    });

    if (result.ok) {
      setSubmitState({
        status: "success",
        message: "Thank you! Our team will get back to you within 24 hours.",
      });
      return;
    }

    setSubmitState({
      status: "error",
      message: result.error || "Unable to submit your inquiry. Please try again.",
    });
  }, []);

  const hasForm = heading || subheading;
  const hasInfo = infoItems.length > 0;
  if (!hasForm && !hasInfo) return null;

  return (
    <section className="contact-section">
      <div className="container">
        <div className="contact-inner">
          {hasForm ? (
            <div className="contact-left">
              {heading ? <h2>{heading}</h2> : null}
              {subheading ? <p className="sub">{subheading}</p> : null}
              <div className="contact-form-panel">
                <CommonForm
                  inline
                  variant="inquiry"
                  showHeader={false}
                  onSubmit={handleSubmit}
                  isSubmitting={submitState.status === "submitting"}
                  submitStatus={submitState.status}
                  submitMessage={submitState.message}
                />
              </div>
            </div>
          ) : null}

          {hasInfo ? (
            <aside className="contact-right">
              <div className="contact-card">
                {infoItems.map((item) => (
                  <InfoItem
                    key={`${item.itemType}-${item.title}`}
                    item={item}
                    mapLink={item.itemType === "address" ? mapLink : undefined}
                    mapLinkText={item.itemType === "address" ? mapLinkText : undefined}
                  />
                ))}
              </div>
            </aside>
          ) : null}
        </div>
      </div>
    </section>
  );
}
