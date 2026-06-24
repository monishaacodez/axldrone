"use client";

import { useRef } from "react";
import Image from "next/image";
import "./_career-banner.scss";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function CareerBanner({
  imageEnabled = true,
  imageSrc = "",
  title = "",
  desc = "",
  ctaText = "View current openings",
  ctaLink = "",
  ctaClass = "",
}) {
  const imageContainerRef = useRef(null);
  const resolvedImageSrc = imageSrc || "/images/career/about-career.png";
  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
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

  return (
    <section className="career-banner">
      <div className="banner-content">
        <div className="container">
            <motion.div className="banner-text"
              variants={{
                hidden: { y: 40, opacity: 0 },
                visible: { y: 0, opacity: 1 },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5 }}
            >
                <h1>{title}</h1>
                <p>{desc}</p>
                <a
                  className={"primary-action-link" + (ctaClass ? ` ${ctaClass}` : "")}
                  href={ctaLink}
                  aria-label={ctaText}
                >
                  {ctaText}
                </a>
            </motion.div>
        </div>
      </div>

        <div className="career-image-wrap" ref={imageContainerRef}>
          {imageEnabled && (
            <div className="career-image">
              <motion.div className="career-image-zoom" style={{ scale: zoomScale }}>
                  <Image
                    src={resolvedImageSrc}
                    alt="Axldrone team and drone"
                    fill
                    sizes="(max-width: 768px) 100vw, 100vw"
                    style={{ objectFit: "cover" }}
                    priority={false}
                  />
              </motion.div>
            </div>
          )}
        </div>
    </section>
  );
}