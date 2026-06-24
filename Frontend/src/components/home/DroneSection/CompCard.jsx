"use client";

import Image from "next/image";
import ActionButtons from "../../UI/ActionButton";

export default function CompCard({ title, image, imageAlt, button }) {
  const alt =
    typeof imageAlt === "string" && imageAlt.trim() ? imageAlt.trim() : "";
  const actions =
    button && typeof button.text === "string" && button.text.trim()
      ? [
          {
            type: button.type || "link",
            text: button.text.trim(),
            link: typeof button.link === "string" ? button.link.trim() : "",
            openInNewTab: Boolean(button.openInNewTab),
          },
        ]
      : [];
  return (
    <div className="DroneComp-card">
      <div className="Dronecomp-block">
        <div className="image-layer">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="bg-img"
          />
        </div>
        <div className="overlay">
          <div className="comp-title">{title}</div>
          {actions.length > 0 ? <ActionButtons actions={actions} /> : null}
        </div>
      </div>
    </div>
  );
}
