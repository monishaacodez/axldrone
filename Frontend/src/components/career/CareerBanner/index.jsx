"use client";

import { useRef } from "react";
import Image from "next/image";
import "./_career-banner.scss";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function CareerBanner({
  imageEnabled = false,
  imageSrc = "",
  imageAlt = "",
  title = "",
  desc = "",
  ctaText = "",
  ctaLink = "",
  ctaClass = "",
}) {
  const imageContainerRef = useRef(null);
  const showImage = imageEnabled && Boolean(imageSrc);
  const showCta = Boolean(ctaText?.trim() || ctaLink?.trim());

  const { scrollYProgress } = useScroll({
    ...(showImage ? { target: imageContainerRef } : {}),
    offset: ["start end", "end start"],
  });
  const zoomScale = useSpring(
    useTransform(scrollYProgress, [0, 0.45, 1], [1.22, 1.08, 1]),
    {
      stiffness: 120,
      damping: 24,
      mass: 0.2,
    }
  );

  if (!title && !desc && !showImage && !showCta) {
    return null;
  }

  const finalCtaLink = ctaLink ? ctaLink : "#open-positions";
  const handleSmoothScroll = (e) => {
    if (finalCtaLink.startsWith("#")) {
      e.preventDefault(); // 1. This stops Next.js from interfering
      
      const targetId = finalCtaLink.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        // 2. This forces the smooth scroll every single time
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        
        // 3. Optional: This updates the URL without triggering Next.js routing bugs
        window.history.pushState(null, "", finalCtaLink); 
      }
    }
  };
  return (
    <section className="career-banner">
      <div className="banner-content">
        <div className="container">
          <motion.div
            className="banner-text"
            variants={{
              hidden: { y: 40, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
          >
            {title ? <h1>{title}</h1> : null}
            {desc ? <p>{desc}</p> : null}
            {showCta ? (
              <Link
                className={
                  "primary-action-link" + (ctaClass ? ` ${ctaClass}` : "")
                }
                // If ctaLink is not provided, default to "#open-positions" anchor link
                href={finalCtaLink}
                aria-label={ctaText}
                onClick={handleSmoothScroll}
                scroll={false} // This prevents Next.js from auto-scrolling to the top on navigation
              >
                {ctaText}
              </Link>
            ) : null}
          </motion.div>
        </div>
      </div>

      <div className="career-image-wrap" ref={imageContainerRef}>
        {showImage ? (
          <div className="career-image">
            <motion.div
              className="career-image-zoom"
              style={{ scale: zoomScale }}
            >
              <Image
                src={imageSrc}
                alt={imageAlt || title || ""}
                fill
                sizes="(max-width: 768px) 100vw, 100vw"
                style={{ objectFit: "cover" }}
                priority={false}
              />
            </motion.div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
