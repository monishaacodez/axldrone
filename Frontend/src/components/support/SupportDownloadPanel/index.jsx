"use client";

import Image from "next/image";
import "./_support-download-panel.scss";

export default function SupportDownloadPanel({
  heading = "",
  text = "",
  panelLogo = "",
  panelLogoAlt = "",
}) {
  const hasLogo = Boolean(panelLogo?.trim());
  const hasHeading = Boolean(heading?.trim());
  const hasText = Boolean(text?.trim());

  if (!hasLogo && !hasHeading && !hasText) {
    return null;
  }

  return (
    <div className="support-download-panel">
      <div className="support-download-panel__inner">
        {hasLogo ? (
          <div className="support-download-panel__brand">
            <Image
              src={panelLogo}
              alt={panelLogoAlt || ""}
              width={186}
              height={29}
              className="support-download-panel__logo"
            />
          </div>
        ) : null}

        {hasHeading ? (
          <div className="support-download-panel__heading-wrap">
            <h2
              id="support-download-modal-title"
              className="support-download-panel__heading"
            >
              {heading}
            </h2>
          </div>
        ) : null}

        {hasText ? (
          <div className="support-download-panel__text-wrap">
            <p className="support-download-panel__text">
              {text}
            </p>
          </div>
        ) : null}

        <span className="support-download-panel__accent" aria-hidden="true" />
      </div>
    </div>
  );
}
