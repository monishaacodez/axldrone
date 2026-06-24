"use client";

import Image from "next/image";
import "./_audience.scss";
import Headingblock from "@/components/modules/SectionHeader";
import IconFeatures from "@/components/modules/IconFeatures";
import { motion } from "framer-motion";

export default function AudienceSection({ cms }) {
  const heading = typeof cms?.heading === "string" ? cms.heading.trim() : "";
  const desc = typeof cms?.descriptionPlain === "string" ? cms.descriptionPlain.trim() : "";
  const featureCards = Array.isArray(cms?.items)
    ? cms.items
        .filter((it) => it && typeof it.icon === "string" && it.icon.trim())
        .map((it) => ({
          title: it.title || "",
          icon: it.icon,
          iconAlt: it.iconAlt || "",
        }))
    : [];
  const sideImage = typeof cms?.sideImage === "string" ? cms.sideImage.trim() : "";
  const sideAlt = typeof cms?.sideImageAlt === "string" ? cms.sideImageAlt.trim() : "";

  const showHeader = Boolean(heading || desc);
  const showIcons = featureCards.length > 0;
  const showSide = Boolean(sideImage);

  if (!showHeader && !showIcons && !showSide) return null;

  return (
    <section className="audience-section">
      <div className="audience-section__wrapper">
        <div className="container">
          <div className="audience-section__content">
            {showHeader ? (
              <Headingblock
                className="audience-section__header"
                align="left-align"
                items={[
                  {
                    ...(heading ? { heading } : {}),
                    ...(desc ? { desc } : {}),
                  },
                ]}
              />
            ) : null}
            {showIcons ? (
              <IconFeatures items={featureCards} extraClass="audience-section__features" />
            ) : null}
          </div>
        </div>

        {showSide ? (
          <motion.div
            className="audience-section__media"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Image
              src={sideImage}
              alt={sideAlt}
              width={710}
              height={872}
              className="phone-mockup"
            />
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
