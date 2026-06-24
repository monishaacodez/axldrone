"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import "./_app-banner.scss";
import ActionButtons from "@/components/UI/ActionButton";

export default function AppLaunchBanner({
  title = "",
  highlight = "",
  extraText = "",
  image = "",
  imageAlt = "",
  appStoreLink = "",
  playStoreLink = "",
  appStoreImage = "",
  playStoreImage = "",
  appStoreBadgeAlt = "",
  playStoreBadgeAlt = "",
  buttonText = "",
  buttonLink = "",
  downloadButtonType = "border-btn",
  downloadOpenInNewTab = false,
}) {
  const hasHeadline = Boolean(
    title?.trim() || highlight?.trim() || extraText?.trim(),
  );
  const hasButton = Boolean(buttonText?.trim() && buttonLink?.trim());
  const hasImage = Boolean(typeof image === "string" && image.trim());
  const showAppStore = Boolean(appStoreImage?.trim());
  const showPlayStore = Boolean(playStoreImage?.trim());
  const hasStores = showAppStore || showPlayStore;
  const imgAlt =
    (typeof imageAlt === "string" && imageAlt.trim()) || title?.trim() || "App launch";

  function renderStoreBadge({ link, image, alt, width, height }) {
    if (!image?.trim()) return null;

    const badgeAlt = alt?.trim() || "Store badge";
    const badgeImage = <Image src={image} alt={badgeAlt} width={width} height={height} />;

    if (link?.trim()) {
      return (
        <a href={link} target="_blank" rel="noopener noreferrer">
          {badgeImage}
        </a>
      );
    }

    return badgeImage;
  }

  if (!hasHeadline && !hasImage && !hasStores && !hasButton) return null;

  const bannerViewport = { once: true, amount: 0.15, margin: "0px 0px 120px 0px" };

  return (
    <section className="app-download-banner">
      {hasImage ? (
        <div className="app-download-banner__image-wrap">
          <motion.div
            className="app-download-banner__graphic-container"
            initial={{ scale: 1.15, y: 120, rotateX: 15, filter: "blur(20px)", opacity: 0 }}
            whileInView={{ scale: 1, y: 0, rotateX: 0, filter: "blur(0px)", opacity: 1 }}
            viewport={bannerViewport}
            transition={{
              duration: 1.4,
              delay: 0,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.div
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                src={image}
                alt={imgAlt}
                width={1920}
                height={1080}
                className="app-download-banner__image"
                priority
              />
            </motion.div>
          </motion.div>
        </div>
      ) : null}

      <div className="app-download-banner__content-wrap">
        <div className="container">
          <div className="app-download-banner__content">
            {hasHeadline ? (
              <motion.h2
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={bannerViewport}
                transition={{
                  duration: 1,
                  delay: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {title ? (
                  <>
                    {title}
                    <br />
                  </>
                ) : null}
                {highlight ? <span>{highlight}</span> : null}
                {extraText ? <> {extraText}</> : null}
              </motion.h2>
            ) : null}

            {hasStores ? (
              <motion.div
                className="app-download-banner__stores"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={bannerViewport}
                transition={{
                  duration: 1,
                  delay: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {showAppStore
                  ? renderStoreBadge({
                      link: appStoreLink,
                      image: appStoreImage,
                      alt: appStoreBadgeAlt || "Download on App Store",
                      width: 160,
                      height: 48,
                    })
                  : null}

                {showPlayStore
                  ? renderStoreBadge({
                      link: playStoreLink,
                      image: playStoreImage,
                      alt: playStoreBadgeAlt || "Get it on Google Play",
                      width: 123,
                      height: 28,
                    })
                  : null}
              </motion.div>
            ) : null}

            {hasButton ? (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={bannerViewport}
                transition={{
                  duration: 1,
                  delay: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <ActionButtons
                  className="app-download-banner__actions"
                  actions={[
                    {
                      type: downloadButtonType || "border-btn",
                      text: buttonText,
                      link: buttonLink,
                      variant:
                        downloadButtonType === "border-btn"
                          ? "orange-border arrow-btn-blk"
                          : "",
                      openInNewTab: downloadOpenInNewTab,
                    },
                  ]}
                />
              </motion.div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
