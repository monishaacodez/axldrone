"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import useAboutBannerReveal from "./useAboutBannerReveal";
import "./_about-banner.scss";

const easeSmooth = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: easeSmooth },
  },
};

function buildHeadingContent(heading, highlightText) {
  if (!heading) return null;
  if (!highlightText || !heading.includes(highlightText)) return heading;

  const [before, after] = heading.split(highlightText);
  return (
    <>
      {before}
      <span className="highlight">{highlightText}</span>
      {after}
    </>
  );
}

export default function AboutBanner({
  data,
  extraClass = "",
  ariaLabel = "About axldrone",
}) {
  const sectionRef = useRef(null);
  const revealRef = useRef(null);
  const yearRef = useRef(null);
  const highlightRef = useRef(null);

  const { heading, highlightText, lead, year = "2017", highlight } = data ?? {};

  useAboutBannerReveal({
    sectionRef,
    revealRef,
    yearRef,
    highlightRef,
  });

  if (!data) return null;

  return (
    <section
      ref={sectionRef}
      className={["about-banner", extraClass].filter(Boolean).join(" ")}
      aria-label={ariaLabel}
    >
      <div className="container about-banner__container">
        <div className="about-banner__layout">
          <div className="about-banner__copy">
            {heading ? (
              <h1 className="about-banner__title">
                {buildHeadingContent(heading, highlightText)}
              </h1>
            ) : null}

            {lead ? (
              <motion.p
                className="about-banner__lead"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.35 }}
                variants={fadeUp}
              >
                {lead}
              </motion.p>
            ) : null}
          </div>

          <div className="about-banner__aside">
            <div ref={revealRef} className="about-banner__reveal">
              <div className="about-banner__stage">
                <div
                  ref={yearRef}
                  className="about-banner__year"
                  aria-hidden="true"
                >
                  {year}
                </div>

                {highlight ? (
                  <aside
                    ref={highlightRef}
                    className="about-banner__highlight"
                  >
                  {highlight.heading ? (
                    <div className="about-banner__highlight-title">
                      {highlight.heading}
                    </div>
                  ) : null}
                  {highlight.body ? (
                    <div className="about-banner__highlight-body">
                      {highlight.body}
                    </div>
                  ) : null}
                  </aside>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
