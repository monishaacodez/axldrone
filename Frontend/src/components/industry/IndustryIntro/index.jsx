"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import ActionButtons from "@/components/UI/ActionButton";
import "./_industryintro.scss";

const easeSmooth = [0.16, 1, 0.3, 1]; // smooth decelerate
const easeSmoothOut = [0.22, 1, 0.28, 1];

const viewportRepeat = {
  once: false,
  amount: 0.18,
  margin: "0px 0px -8% 0px",
};

const wrapperVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.08,
    },
  },
};

const contentVariants = {
  hidden: {
    transition: {
      staggerChildren: 0.05,
      when: "afterChildren",
    },
  },
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.04,
      when: "beforeChildren",
    },
  },
};

const benefitsListVariants = {
  hidden: {
    transition: {
      staggerChildren: 0.04,
      when: "afterChildren",
    },
  },
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
      when: "beforeChildren",
    },
  },
};

const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 28,
    transition: {
      duration: 0.45,
      ease: easeSmoothOut,
    },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      ease: easeSmooth,
    },
  },
};

/** Softer motion for benefit rows */
const benefitItemVariants = {
  hidden: {
    opacity: 0,
    y: 22,
    transition: {
      duration: 0.42,
      ease: easeSmoothOut,
    },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.82,
      ease: easeSmooth,
    },
  },
};

function BenefitVisual({ item }) {
  if (item.stat) {
    const { value, suffix } = item.stat;
    return (
      <div className="benefitItem__visual benefitItem__visual--stat" aria-hidden="true">
        <span className="benefitItem__statValue">{value}</span>
        {suffix ? <span className="benefitItem__statSuffix">{suffix}</span> : null}
      </div>
    );
  }

  if (item.icon) {
    return (
      <div className="benefitItem__visual benefitItem__visual--icon">
        <Image src={item.icon} alt={item.iconAlt || ""} width={24} height={24} />
      </div>
    );
  }

  return null;
}

/** Page supplies intro copy, CTA, and benefits via `data`. */
export default function IndustryIntroSection({ data }) {
  const actions = [
    {
      type: "border-btn",
      text: data.buttonText,
      link: data.buttonLink,
      variant: "orange-border arrow-btn-blk",
      openInNewTab: Boolean(data.buttonOpenInNewTab),
    },
  ];

  return (
    <section className="industryIntroSection">
      <div className="container">
        <motion.div
          className="industryIntroWrapper"
          initial="hidden"
          whileInView="visible"
          viewport={viewportRepeat}
          variants={wrapperVariants}
        >
          <motion.div className="contentBlock" variants={contentVariants}>
            <motion.h1 variants={fadeUpVariants}>{data.heading}</motion.h1>
            <motion.div className="text-body-lg" variants={fadeUpVariants}>
              {data.description}
            </motion.div>
            <motion.div variants={fadeUpVariants}>
              <ActionButtons actions={actions} />
            </motion.div>
          </motion.div>

          <motion.ul className="benefitsBlock" variants={benefitsListVariants}>
            {data.benefits.map((item, index) => (
              <motion.li
                className="benefitItem"
                key={index}
                variants={benefitItemVariants}
              >
                <BenefitVisual item={item} />
                <div className="benefitItem__text">{item.text}</div>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
