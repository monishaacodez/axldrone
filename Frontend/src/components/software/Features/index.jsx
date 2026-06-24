"use client";

import React from "react";
import { motion } from "framer-motion";
import "./_features.scss";
import SectionHeader from "@/components/modules/SectionHeader";
import { openInNewTabProps } from "@/lib/headerNavUtils";

const FeatureCard = ({ item, index }) => {
  const hasIcon = Boolean(typeof item.icon === "string" && item.icon.trim());
  const hasTitle = Boolean(item.title?.trim());
  const hasDesc = Boolean(item.desc?.trim());
  const link = typeof item.link === "string" ? item.link.trim() : "";

  if (!hasIcon && !hasTitle && !hasDesc) return null;

  const motionProps = {
    className: `feature-card${link ? " feature-card--linked" : ""}`,
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: false, amount: 0.2 },
    transition: {
      duration: 0.5,
      delay: index * 0.05,
      ease: [0.22, 1, 0.36, 1],
    },
  };

  const cardBody = (
    <>
      {hasIcon ? (
        <div className="feature-card__icon">
          <img src={item.icon} alt={item.iconAlt || item.title || "Feature"} />
        </div>
      ) : null}
      {hasIcon ? (
        <motion.div
          className="feature-card__line"
          initial={{ width: 0 }}
          whileInView={{ width: "11.9rem" }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            duration: 0.6,
            delay: index * 0.05 + 0.4,
            ease: "easeOut",
          }}
        />
      ) : null}
      {hasTitle ? <h3 className="feature-card__title">{item.title}</h3> : null}
      {hasDesc ? <p className="feature-card__desc">{item.desc}</p> : null}
    </>
  );

  if (link) {
    return (
      <motion.a href={link} {...openInNewTabProps(Boolean(item.openInNewTab))} {...motionProps}>
        {cardBody}
      </motion.a>
    );
  }

  return <motion.div {...motionProps}>{cardBody}</motion.div>;
};

export default function SoftwareFeatures({ cms }) {
  const heading = typeof cms?.heading === "string" ? cms.heading.trim() : "";
  const sectionDesc =
    typeof cms?.descriptionPlain === "string" ? cms.descriptionPlain.trim() : "";
  const featureData = Array.isArray(cms?.items)
    ? cms.items.filter((it) => it?.title || it?.desc || it?.icon)
    : [];

  if (!heading && !sectionDesc && featureData.length === 0) return null;

  const headerItems =
    heading || sectionDesc
      ? [
          {
            ...(heading ? { heading } : {}),
            ...(sectionDesc ? { desc: sectionDesc } : {}),
          },
        ]
      : [];

  return (
    <section className="software-features">
      <div className="container">
        {headerItems.length ? <SectionHeader align="center" items={headerItems} /> : null}
        {featureData.length ? (
          <div className="software-features__grid">
            {featureData.map((item, index) => (
              <FeatureCard key={`${item.title}-${index}`} item={item} index={index} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
