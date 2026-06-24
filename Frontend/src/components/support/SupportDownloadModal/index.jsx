"use client";

import { useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import SupportDownloadPanel from "../SupportDownloadPanel";
import SupportDownloadForm from "../SupportDownloadForm";
import "./_support-download-modal.scss";

export default function SupportDownloadModal({
  isOpen,
  onClose,
  productTitle = "",
  onVerify,
  downloadModal = null,
  isSubmitting = false,
  submittingButtonText = "Submitting…",
  submitError = "",
}) {
  const panel = downloadModal || {};
  const modalTitleId = panel.panelHeading?.trim()
    ? "support-download-modal-title"
    : undefined;

  const handleClose = useCallback(() => {
    if (isSubmitting) return;
    onClose?.();
  }, [isSubmitting, onClose]);

  const handleEscape = useCallback(
    (event) => {
      if (event.key === "Escape" && !isSubmitting) handleClose();
    },
    [handleClose, isSubmitting],
  );

  useEffect(() => {
    if (!isOpen) return undefined;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, handleEscape]);

  if (!isOpen) return null;

  const modal = (
    <div
      className="support-download-modal"
      role="presentation"
      onClick={handleClose}
    >
      <div
        className="support-download-modal__dialog"
        role="dialog"
        aria-modal="true"
        {...(modalTitleId ? { "aria-labelledby": modalTitleId } : { "aria-label": "Download" })}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="support-download-modal__close"
          onClick={handleClose}
          aria-label="Close"
          disabled={isSubmitting}
        >
          <span aria-hidden="true">&times;</span>
        </button>
        <div className="support-download-modal__layout">
          <div className="support-download-modal__left">
            <SupportDownloadPanel
              heading={panel.panelHeading}
              text={panel.panelText}
              panelLogo={panel.panelLogo}
              panelLogoAlt={panel.panelLogoAlt}
            />
          </div>
          <div className="support-download-modal__right">
            <SupportDownloadForm
              productTitle={productTitle}
              onSubmit={onVerify}
              isSubmitting={isSubmitting}
              submittingButtonText={submittingButtonText}
              submitError={submitError}
              formHeading={panel.formHeading}
              formIntro={panel.formIntro}
              nameLabel={panel.nameLabel}
              emailLabel={panel.emailLabel}
              mobileLabel={panel.mobileLabel}
              submitButtonText={panel.submitButtonText}
            />
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") return modal;

  return createPortal(modal, document.body);
}
