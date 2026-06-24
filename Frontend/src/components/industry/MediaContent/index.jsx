"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import useHydrated from "@/hooks/useHydrated";
import ActionButtons from "@/components/UI/ActionButton";
import HighlightLine from "@/components/home/HighlightLine";
import SplitReveal from "@/components/home/SplitReveal";
import { strapiRichTextToParagraphs } from "@/lib/richtext";
import "./_media-content.scss";

const easeOut = [0.22, 1, 0.36, 1];

const inViewOptions = {
  amount: 0.1,
  once: true,
  margin: "0px 0px 80px 0px",
};

function getAnimationConfig(isMobile) {
  if (isMobile) {
    return {
      sectionVariants: {
        hidden: {
          transition: { staggerChildren: 0.015, when: "afterChildren" },
        },
        visible: {
          transition: {
            staggerChildren: 0.035,
            delayChildren: 0.01,
            when: "beforeChildren",
          },
        },
      },
      fadeUpVariants: {
        hidden: {
          opacity: 0,
          y: 18,
          transition: { duration: 0.15, ease: easeOut },
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.26, ease: easeOut },
        },
      },
      contentVariants: {
        hidden: {
          transition: { staggerChildren: 0.015, when: "afterChildren" },
        },
        visible: {
          transition: {
            staggerChildren: 0.03,
            delayChildren: 0.01,
            when: "beforeChildren",
          },
        },
      },
    };
  }

  return {
    sectionVariants: {
      hidden: {
        transition: { staggerChildren: 0.04, when: "afterChildren" },
      },
      visible: {
        transition: {
          staggerChildren: 0.1,
          delayChildren: 0.04,
          when: "beforeChildren",
        },
      },
    },
    fadeUpVariants: {
      hidden: {
        opacity: 0,
        y: 40,
        transition: { duration: 0.28, ease: easeOut },
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: easeOut },
      },
    },
    contentVariants: {
      hidden: {
        transition: { staggerChildren: 0.03, when: "afterChildren" },
      },
      visible: {
        transition: {
          staggerChildren: 0.08,
          delayChildren: 0.04,
          when: "beforeChildren",
        },
      },
    },
  };
}

export default function MediaContent({
  data = {
    image: "/images/demo.jpg",
    alt: "Demo Image",
    reverse: false,
    heading: "",
    highlightText: "",
    description: "",
    actions: [],
  },
}) {
  const sectionRef = useRef(null);
  const hydrated = useHydrated();
  const isInView = useInView(sectionRef, inViewOptions);
  const [hasRevealed, setHasRevealed] = useState(false);
  const [animationConfig, setAnimationConfig] = useState(() =>
    getAnimationConfig(false)
  );

  useEffect(() => {
    setAnimationConfig(
      getAnimationConfig(window.matchMedia("(max-width: 990px)").matches)
    );
  }, []);

  useEffect(() => {
    if (isInView) {
      setHasRevealed(true);
    }
  }, [isInView]);

  const motionState =
    hydrated && (hasRevealed || isInView) ? "visible" : "hidden";
  const { sectionVariants, fadeUpVariants, contentVariants } = animationConfig;

  const actions =
    data.actions ??
    (data.buttonText
      ? [
          {
            type: "border-btn",
            text: data.buttonText,
            link: data.buttonLink ?? "#",
            variant: "orange-border arrow-btn-blk",
          },
        ]
      : []);

  const paragraphs =
    Array.isArray(data.paragraphs) && data.paragraphs.length
      ? data.paragraphs
      : strapiRichTextToParagraphs(data.description);

  return (
    <motion.section
      ref={sectionRef}
      className="mediaContent"
      initial="hidden"
      animate={hydrated ? motionState : false}
      variants={sectionVariants}
    >
      <motion.div className="container">
        <div className={`mediaContentWrapper ${data.reverse ? "reverse" : ""}`}>
          {data.image ? (
            <motion.div className="mediaBlock" variants={fadeUpVariants}>
              <Image
                src={data.image}
                alt={data.alt || "Image"}
                width={488}
                height={635}
                className="mediaImage"
              />
            </motion.div>
          ) : null}

          <motion.div className="contentBlock" variants={contentVariants}>
            {data.heading ? (
              <motion.div variants={fadeUpVariants}>
                <SplitReveal
                  as="div"
                  className="nobg-split-reveal"
                  showHeading={false}
                  splitextcreative={false}
                >
                  <HighlightLine text={data.heading} />
                </SplitReveal>
              </motion.div>
            ) : null}

            {paragraphs.length > 0 ? (
              <motion.div
                className="mediaContent__description"
                variants={fadeUpVariants}
              >
                {paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-body-lg">
                    {paragraph}
                  </p>
                ))}
              </motion.div>
            ) : null}

            {actions.length > 0 ? (
              <motion.div variants={fadeUpVariants}>
                <ActionButtons
                  className="mediaContent__actions"
                  actions={actions}
                />
              </motion.div>
            ) : null}
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
