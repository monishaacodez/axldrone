"use client";

import { useState, useRef, useEffect } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

import Image from "next/image";

import "./_banner-intro.scss";

import SplitReveal from "@/components/home/SplitReveal";
import HighlightLine from "@/components/home/HighlightLine";

export default function BannerIntro({ data }) {
  if (!data || typeof data !== "object") return null;

  const introLine = String(data.introLine ?? "").trim();
  const hasIntro = data.intro != null || introLine;
  const hasStores = Boolean(
    (typeof data.appStoreLink === "string" && data.appStoreLink.trim()) ||
      (typeof data.playStoreLink === "string" && data.playStoreLink.trim()),
  );
  const hasTop = Boolean(
    (typeof data.logo === "string" && data.logo.trim()) ||
      hasIntro ||
      hasStores ||
      (typeof data.phoneImage === "string" && data.phoneImage.trim()),
  );
  const hasVideo = Boolean(
    (typeof data.videoThumbnail === "string" && data.videoThumbnail.trim()) ||
      (typeof data.platformTitle === "string" && data.platformTitle.trim()) ||
      (typeof data.platformDescription === "string" && data.platformDescription.trim()) ||
      (typeof data.videoUrl === "string" && data.videoUrl.trim()) ||
      (typeof data.playIcon === "string" && data.playIcon.trim()) ||
      (typeof data.videoPreviewLabel === "string" && data.videoPreviewLabel.trim()) ||
      (typeof data.backgroundMarqueeText === "string" && data.backgroundMarqueeText.trim()),
  );

  if (!hasTop && !hasVideo) return null;

  // VIDEO POPUP
  const [showVideo, setShowVideo] = useState(false);

  // REFS
  const phoneRef = useRef(null);
  const platformRef = useRef(null);

  // SCROLL LOCK
  useEffect(() => {
    if (showVideo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showVideo]);

  /**
   * PHONE PARALLAX
   */
  const { scrollYProgress: phoneScroll } = useScroll({
    target: phoneRef,
    offset: ["start end", "end start"],
  });

  const rawPhoneY = useTransform(
    phoneScroll,
    [0, 1],
    [-40, 40]
  );

  const phoneY = useSpring(rawPhoneY, {
    stiffness: 70,
    damping: 22,
    mass: 0.4,
  });

  /**
   * PLATFORM TEXT PARALLAX
   * activates when section reaches center
   */
  const { scrollYProgress: platformScroll } = useScroll({
    target: platformRef,
    offset: ["start end", "end start"],
  });

  const rawTextX = useTransform(
    platformScroll,
    [0, 0.35, 0.75, 1],
    [400, 0, 0, -400]
  );

  const textX = useSpring(rawTextX, {
    stiffness: 40,
    damping: 25,
    mass: 0.5,
  });

  const rawTextY = useTransform(
    platformScroll,
    [0, 0.35, 0.75, 1],
    [-150, 0, 0, 0]
  );

  const textY = useSpring(rawTextY, {
    stiffness: 40,
    damping: 25,
    mass: 0.5,
  });

  return (
    <section className="software-banner-intro">

      <div className="container">

        {/* TOP SECTION */}
        <div className="software-banner-intro__top">

          {/* LEFT CONTENT */}
          <motion.div
            className="software-banner-intro__content"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            {/* LOGO */}
            {data.logo && (
              <div className="app-name">

                <Image
                  src={data.logo}
                  alt={(typeof data.logoAlt === "string" && data.logoAlt.trim()) || "Logo"}
                  width={321}
                  height={55}
                  className="app-logo"
                  priority
                  quality={100}
                />

              </div>
            )}

            {(data.intro != null ||
              String(data.introLine ?? "").trim()) ? (
            <SplitReveal
              className="nobg-split-reveal"
              showHeading={false} splitextcreative={false}
            >
              {data.intro != null ? (
                data.intro
              ) : (
                <HighlightLine text={data.introLine} />
              )}
            </SplitReveal>
            ) : null}

            {/* STORE BADGES */}
            {(data.appStoreLink || data.playStoreLink) && (
              <div className="store-badges">

                {data.appStoreLabel && (
                  <small>{data.appStoreLabel}</small>
                )}

                <div className="badge-row">

                  {data.appStoreLink && (
                    <a
                      href={data.appStoreLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={data.appStoreImage}
                        alt="Download on App Store"
                        width={106}
                        height={24}
                        quality={100}
                      />
                    </a>
                  )}

                  {data.playStoreLink && (
                    <a
                      href={data.playStoreLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Image
                        src={data.playStoreImage}
                        alt="Get it on Google Play"
                        width={106}
                        height={24}
                        quality={100}
                      />
                    </a>
                  )}

                </div>

              </div>
            )}

          </motion.div>

          {/* RIGHT PHONE IMAGE */}
          {data.phoneImage && (
            <motion.div
              className="software-banner-intro__phone-wrap"
              ref={phoneRef}
              style={{
                y: phoneY,
              }}
            >

              <motion.div
                className="phone-image-wrap"
                initial={{
                  opacity: 0,
                  y: 80,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: false,
                  amount: 0.3,
                }}
                transition={{
                  duration: 1.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >

                <Image
                  src={data.phoneImage}
                  alt="Phone mockup"
                  width={522}
                  height={799}
                  className="phone-image"
                  priority
                  quality={100}
                />

              </motion.div>

            </motion.div>
          )}

        </div>
      </div>


      {/* VIDEO SECTION */}
      {hasVideo ? (
      <section
        className="platform-video-sec"
        ref={platformRef}
      >

        {/* BG TEXT */}
        {(typeof data.backgroundMarqueeText === "string" && data.backgroundMarqueeText.trim()) ? (
        <motion.div
          className="bg-text"
          style={{
            x: textX,
            y: textY,
          }}
        >
          {data.backgroundMarqueeText}
        </motion.div>
        ) : null}

        <div className="container">
          <div className="platform-video-grid">

            {/* VIDEO THUMB */}
            <motion.div
              className="video-thumb-wrap"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              style={{ transformStyle: "preserve-3d" }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              {data.videoThumbnail && (
                <Image
                  src={data.videoThumbnail}
                  alt={(typeof data.videoThumbnailAlt === "string" && data.videoThumbnailAlt.trim()) || "Platform video"}
                  width={550}
                  height={674}
                  className="video-thumb"
                  quality={100}
                />
              )}

              {/* OVERLAY */}
              <div className="video-overlay">

                {(typeof data.videoPreviewLabel === "string" && data.videoPreviewLabel.trim()) ? (
                <span className="video-label">
                  {data.videoPreviewLabel}
                </span>
                ) : null}

                <button
                  type="button"
                  className="play-btn"
                  onClick={() => data.videoUrl && setShowVideo(true)}
                  aria-label="Play Video"
                  disabled={!data.videoUrl}
                >

                  {data.playIcon && (
                    <Image
                      src={data.playIcon}
                      alt={(typeof data.playIconAlt === "string" && data.playIconAlt.trim()) || "Play"}
                      width={18}
                      height={15}
                      className="play-icon"
                      quality={100}
                    />
                  )}

                </button>

              </div>

            </motion.div>

            {/* CONTENT */}
            <motion.div
              className="platform-copy"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{
                duration: 1,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              {typeof data.platformTitle === "string" && data.platformTitle.trim() ? (
              <div className="para-title">{data.platformTitle}</div>
              ) : null}

              {typeof data.platformDescription === "string" && data.platformDescription.trim() ? (
              <div className="para-desc">{data.platformDescription}</div>
              ) : null}

            </motion.div>

          </div>
        </div>

      </section>
      ) : null}


      {showVideo && (
        <div
          className="video-popup"
          onClick={() => setShowVideo(false)}
        >

          <div
            className="video-popup-inner"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="close-video"
              onClick={() => setShowVideo(false)}
            >
              ✕
            </button>

            <video
              src={data.videoUrl}
              controls
              autoPlay
            />

          </div>

        </div>
      )}

    </section>
  );
}