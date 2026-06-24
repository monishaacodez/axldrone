"use client";

import Image from "next/image";
import "./_build-component.scss";
import HeadingBlock from "@/components/modules/SectionHeader";

export default function BuildComponent({
  title = "",
  descriptionPlain = "",
  imageUrl = "",
  imageAlt = "",
  ctaText = "",
  ctaLink = "",
  type = "link",
  openInNewTab = false,
}) {
  const heading = typeof title === "string" ? title.trim() : "";
  const desc = typeof descriptionPlain === "string" ? descriptionPlain.trim() : "";
  const src = typeof imageUrl === "string" ? imageUrl.trim() : "";
  const alt = typeof imageAlt === "string" && imageAlt.trim() ? imageAlt.trim() : "";
  const label = typeof ctaText === "string" ? ctaText.trim() : "";
  const href = typeof ctaLink === "string" ? ctaLink.trim() : "";
  const sectionActions = label
    ? [
        {
          type: type || "link",
          text: label,
          link: href || "#",
          openInNewTab: Boolean(openInNewTab),
        },
      ]
    : [];

  if (!src) {
    return null;
  }

  const headingItems =
    heading || desc || sectionActions.length
      ? [
          {
            heading,
            desc,
            actions: sectionActions,
          },
        ]
      : [];

  return (
    <section className="build-component-sec">
      {headingItems.length > 0 ? (
        <HeadingBlock
          align="left-align"
          showActions={sectionActions.length > 0}
          items={headingItems}
        />
      ) : null}
      <div className="container">
        <div className="building-wrap">
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={764}
            className="main-img"
          />
        </div>
      </div>
    </section>
  );
}
