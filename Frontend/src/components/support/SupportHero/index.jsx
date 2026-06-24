"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import "./_support-hero.scss";

export default function SupportHero({
  title = "",
  subtitle = "",
  image = "",
  backLink = null,
}) {
  const hasTitle = Boolean(title?.trim());
  const hasSubtitle = Boolean(subtitle?.trim());
  const hasImage = Boolean(image?.trim());
  const hasBackLink = Boolean(backLink?.href?.trim() && backLink?.text?.trim());

  if (!hasTitle && !hasSubtitle && !hasImage && !hasBackLink) {
    return null;
  }

  return (
    <section className="support-hero">
      <div className="container support-hero__container">
        <div className="support-hero__content">
          {hasTitle ? (
            <motion.h1
              className="support-hero__title"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              {title}
            </motion.h1>
          ) : null}
          {hasSubtitle ? (
            <motion.p
              className="support-hero__subtitle"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            >
              {subtitle}
            </motion.p>
          ) : null}
          {hasBackLink ? (
            <motion.div
              className="support-hero__back"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
            >
              <Link
                href={backLink.href}
                className="primary-action-link support-hero__back-link"
              >
                {backLink.text}
              </Link>
            </motion.div>
          ) : null}
        </div>
      </div>
      {hasImage ? (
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
              alt=""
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
