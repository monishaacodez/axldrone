"use client";

import Image from "next/image";
import ActionButtons from "@/components/UI/ActionButton";

function LocationPinIcon() {
  return (
    <Image
      src="/images/about/location.svg"
      alt=""
      width={20}
      height={24}
      className="global-presence-map__popup-pin-img"
      aria-hidden={true}
    />
  );
}

function getMapHref(item) {
  const href = item.mapLink ?? item.link ?? item.url;
  if (href == null) return null;
  const trimmed = String(href).trim();
  return trimmed || null;
}

function PopupItemCard({ item }) {
  const linkLabel = item.linkLabel ?? "View On Map";
  const mapHref = getMapHref(item);

  return (
    <article className="global-presence-map__popup-card">
      <div className="global-presence-map__popup-card-header">
        <span className="global-presence-map__popup-icon" aria-hidden="true">
          <LocationPinIcon />
        </span>

        {item.title ? (
          <div className="global-presence-map__popup-card-title">{item.title}</div>
        ) : null}

        {mapHref ? (
          <div
            className="global-presence-map__popup-actions"
            onClick={(event) => event.stopPropagation()}
          >
            <ActionButtons
              actions={[
                {
                  type: "link",
                  text: linkLabel,
                  link: mapHref,
                  target: "_blank",
                },
              ]}
            />
          </div>
        ) : null}
      </div>

      {item.description ? (
        <div className="global-presence-map__popup-card-desc">{item.description}</div>
      ) : null}
    </article>
  );
}

export default function LocationPopup({ location, position, onClose }) {
  const items = location?.popup?.items ?? [];
  if (!items.length || !position) return null;

  const isMultiple = items.length > 1;
  const { top, left } = position;

  return (
    <div
      className={[
        "global-presence-map__popup",
        isMultiple ? "is-multiple" : "is-single",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ "--popup-top": top, "--popup-left": left }}
      role="dialog"
      aria-modal="true"
      aria-label={location.label || "Location details"}
    >
      <button
        type="button"
        className="global-presence-map__popup-close"
        aria-label="Close location details"
        onClick={onClose}
      />

      <div className="global-presence-map__popup-list">
        {items.map((item) => (
          <PopupItemCard key={item.id ?? item.title} item={item} />
        ))}
      </div>
    </div>
  );
}