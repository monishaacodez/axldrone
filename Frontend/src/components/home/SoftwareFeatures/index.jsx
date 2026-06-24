"use client";

import FeatureCard from "./FeatureCard";
import "./_software_feature.scss";
import HeadingBlock from "@/components/modules/SectionHeader";

export default function SoftwareFeature({ cms }) {
  const heading = typeof cms?.heading === "string" ? cms.heading.trim() : "";
  const desc =
    typeof cms?.descriptionPlain === "string" ? cms.descriptionPlain.trim() : "";
  const items = (cms?.items || []).filter((it) => it?.image);

  if (!items.length) {
    return null;
  }

  const headingItems = heading || desc ? [{ heading, desc }] : [];

  return (
    <section className="software-feature-sec">
      {headingItems.length > 0 ? (
        <HeadingBlock align="center" items={headingItems} />
      ) : null}
      <div className="container">
        <div className="feature-grid">
          {items.map((it, i) => (
            <FeatureCard
              key={`${it.title || "feature"}-${i}`}
              title={it.title}
              desc={it.desc}
              image={it.image}
              imageAlt={it.imageAlt}
              link={it.link}
              openInNewTab={it.openInNewTab}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
