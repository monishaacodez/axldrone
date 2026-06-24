"use client";

import { motion } from "framer-motion";
import "./_rent-drone-text-block.scss";

const easeSmooth = [0.16, 1, 0.3, 1];
const easeSmoothOut = [0.22, 1, 0.28, 1];

const viewportRepeat = {
  once: false,
  amount: 0.2,
  margin: "0px 0px -6% 0px",
};

const staggerContainer = {
  hidden: {
    transition: {
      staggerChildren: 0.06,
      staggerDirection: -1,
    },
  },
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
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

export default function RentDroneTextBlock({
  heading = "",
  body = [],
  headingTag: HeadingTag = "h2",
}) {
  const paragraphs = Array.isArray(body)
    ? body
        .map((block) => {
          if (typeof block === "string") return block;
          if (block?.type === "paragraph" || block?.text || block?.content) {
            return block.text ?? block.content;
          }
          return null;
        })
        .filter(Boolean)
    : [];

  if (!heading && !paragraphs.length) {
    return null;
  }

  return (
    <section
      className="rent-drone-text-block"
      aria-label={heading || "Rent a drone details"}
    >
      <div className="container">
        <motion.div
          className="rent-drone-text-block__content"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportRepeat}
        >
          {heading ? (
            <motion.div variants={fadeUp}>
              <HeadingTag className="rent-drone-text-block__heading">
                {heading}
              </HeadingTag>
            </motion.div>
          ) : null}
          {paragraphs.map((text, index) => (
            <motion.p key={index} variants={fadeUp}>
              {text}
            </motion.p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
