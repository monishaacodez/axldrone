"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import "./_contact-banner.scss";

export default function ContactBanner({
  title,
  subtitle,
  image,
  imageAlt = "",
  imageEnabled = true,
}) {
  if (!title && !subtitle && !imageEnabled) return null;

  return (
    <section className="support-hero contact-banner">
      <div className="container support-hero__container">
        <div className="support-hero__content">
          {title ? (
            <motion.h1
              className="support-hero__title"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              {title}
            </motion.h1>
          ) : null}

          {subtitle ? (
            <motion.p
              className="support-hero__subtitle"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            >
              {subtitle}
            </motion.p>
          ) : null}
        </div>
      </div>

      {imageEnabled && image ? (
        <motion.div
          className="support-hero__media"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          aria-hidden
        >
          <div className="support-hero__image-wrap">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="support-hero__image"
              priority
              sizes="(max-width: 992px) 100vw, 50vw"
            />
          </div>
        </motion.div>
      ) : null}
    </section>
  );
}
