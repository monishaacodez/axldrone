"use client";

import Image from "next/image";
import CardBodyScroll from "./CardBodyScroll";
export default function StackedCardBlock({
  heading,
  body,
  image,
  index = 0,
  className = "",
}) {
  const { src, alt = "" } = image ?? {};

  return (
    <article
      className={["stacked-cards__pin", className].filter(Boolean).join(" ")}
      style={{ zIndex: index + 1 }}
      aria-labelledby={`stacked-card-heading-${index}`}
    >
      <div className="stacked-cards__pin-surface">
        <div className="container stacked-cards__card-inner">
          <div className="stacked-cards__copy">
            {heading ? (
              <div
                id={`stacked-card-heading-${index}`}
                className="stacked-cards__card-heading"
              >
                {heading}
              </div>
            ) : null}
            {body ? <CardBodyScroll>{body}</CardBodyScroll> : null}
          </div>

          <div className="stacked-cards__media">
            {src ? (
              <Image
                src={src}
                alt={alt}
                fill
                className="stacked-cards__image"
                sizes="(max-width: 990px) 100vw, 618px"
              />
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
