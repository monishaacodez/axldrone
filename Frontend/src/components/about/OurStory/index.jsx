"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SplitReveal from "@/components/home/SplitReveal";
import "./_our-story.scss";

const easeSmooth = [0.16, 1, 0.3, 1];
const easeSmoothOut = [0.22, 1, 0.28, 1];

const viewportRepeat = {
  once: false,
  amount: 0.2,
  margin: "0px 0px -6% 0px",
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 16,
    transition: {
      duration: 0.65,
      ease: easeSmoothOut,
    },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: easeSmooth,
    },
  },
};

const staggerContainer = {
  hidden: {
    transition: {
      staggerChildren: 0.08,
      staggerDirection: -1,
    },
  },
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.1,
    },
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

export default function OurStory({
  data,
  extraClass = "",
  ariaLabel = "Our story",
}) {
  if (!data) return null;

  const { label, top, bottom } = data;

  return (
    <section
      className={["our-story", extraClass].filter(Boolean).join(" ")}
      aria-label={ariaLabel}
    >
      <div className="container">
        {top ? (
          <div className="our-story__top">
            <div className="our-story__top-left">
              {label ? (
                <div className="our-story__label">{label}</div>
              ) : null}
              {top.heading ? (
                <SplitReveal
                  as="div"
                  showHeading={false}
                  splitextcreative={false}
                  extraClass="our-story-split-reveal nobg-split-reveal"
                >
                  {buildHeadingContent(top.heading, top.highlightText)}
                </SplitReveal>
              ) : null}
            </div>

            {top.intro ? (
              <div className="our-story__top-right">
                <div className="our-story__intro">{top.intro}</div>
              </div>
            ) : null}
          </div>
        ) : null}

        {bottom ? (
          <div className="our-story__bottom">
            {bottom.image?.src ? (
              <div className="our-story__media">
                <Image
                  src={bottom.image.src}
                  alt={bottom.image.alt ?? ""}
                  fill
                  className="our-story__image"
                  sizes="(max-width: 990px) 100vw, 532px"
                />
              </div>
            ) : null}

            {bottom.paragraphs?.length ? (
              <motion.div
                className="our-story__bottom-copy"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportRepeat}
              >
                {bottom.paragraphs.map((paragraph, index) => (
                  <motion.div
                    key={bottom.paragraphIds?.[index] ?? `our-story-p-${index}`}
                    className="our-story__paragraph"
                    variants={fadeUp}
                  >
                    {paragraph}
                  </motion.div>
                ))}
              </motion.div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
