"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import "./_listing-banner.scss";

const easeSmooth = [0.16, 1, 0.3, 1];

export default function ListingBanner({
  data,
  ariaLabel = "Listing page header",
  showLink = false,
  backLink = null,
}) {
  if (!data?.title && !data?.lead && !data?.image) return null;

  return (
    <section className="listing-banner" aria-label={ariaLabel}>
      <div className="listing-banner__layout">
        <div className="container listing-banner__container">
          <motion.div
            className="listing-banner__copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: easeSmooth }}
          >
            {data?.title ? (
              <h1 className="listing-banner__title">{data.title}</h1>
            ) : null}
            {data?.lead ? (
              <p className="listing-banner__lead">{data.lead}</p>
            ) : null}
            {showLink && backLink ? (
              <Link
                href={backLink.href}
                className="primary-action-link support-hero__back-link"
              >
                {backLink.text}
              </Link>
            ) : null}
          </motion.div>
        </div>

        {data?.image ? (
          <div className="listing-banner__media" aria-hidden={!data?.imageAlt}>
            <Image
              src={data.image}
              alt={data?.imageAlt?.trim() || ""}
              fill
              className="listing-banner__image"
              sizes="(min-width: 991px) 100vw, 100vw"
              priority
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
