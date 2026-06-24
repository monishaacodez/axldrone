"use client";

import Image from "next/image";
import { useEffect } from "react";
import "./_view-intro.scss";
import Headingblock from "@/components/modules/SectionHeader";
import { dataParallaxAttr, initParallax } from "@/js/parallax";

/**
 * Heading copy is driven by `headingItems` (same shape as SectionHeader `items`; supply from each page).
 * Gallery rows use optional `mediaItems`: `{ src, alt, width?, height? }[]`.
 *
 * Buttons: add `actions` on a heading item and pass `showButtons` (default `false`).
 *
 * @see SectionHeader props: subHead, heading, desc, actions (when showButtons)
 */
export default function ProductIntro({
  parallax,
  headingItems,
  mediaItems,
  /** @deprecated Use `headingItems` (Strapi component pages). */
  introItems,
  /** @deprecated Use `mediaItems` (Strapi component pages). */
  mediaCards,
  align = "left-align",
  headingTag,
  animate = false,
  /** Renders `actions` from heading items when true. Default off. */
  showButtons = false,
  /** @deprecated Use `showButtons` */
  showActions,
}) {
  const showHeadingActions = showActions ?? showButtons;
  const dataParallax = dataParallaxAttr(parallax);
  const headingPayload =
    Array.isArray(headingItems) && headingItems.length > 0
      ? headingItems
      : Array.isArray(introItems) && introItems.length > 0
        ? introItems
        : [];

  useEffect(() => {
    if (dataParallax == null) return undefined;
    const cleanup = initParallax();
    return () => cleanup();
  }, [dataParallax]);

  const mediaSource = Array.isArray(mediaItems)
    ? mediaItems
    : Array.isArray(mediaCards)
      ? mediaCards
      : [];
  const cards = mediaSource.filter((c) => c?.src);
  if (headingPayload.length === 0 && cards.length === 0) {
    return null;
  }

  return (
    <>
      <section className="product__intro " >
        {headingPayload.length > 0 ? (
          <Headingblock
            align={align}
            headingTag={headingTag}
            animate={animate}
            showActions={showHeadingActions}
            items={headingPayload}
          />
        ) : null}
        {cards.length > 0 ? (
          <div className="product__media-row container" aria-label="Product visuals">
            {cards.map((card, index) => (
              <article className="product__media-card" key={`${card.src}-${index}`}>
                <Image
                  src={card.src}
                  alt={card.alt || ""}
                  width={card.width ?? 517}
                  height={card.height ?? 382}
                  className="product__media-image"
                />
              </article>
            ))}
          </div>
        ) : null}
      </section>
    </>
  );
}
