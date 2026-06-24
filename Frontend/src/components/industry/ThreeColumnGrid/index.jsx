"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

import "./_threecol.scss";
import Headingblock from "@/components/modules/SectionHeader";

const easeOut = [0.22, 1, 0.36, 1];

const inViewOptions = {
  amount: 0.12,
  once: true,
  margin: "0px 0px 80px 0px",
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.32,
      ease: easeOut,
      delay: index * 0.07,
    },
  }),
};

const imageVariants = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: (index) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: easeOut,
      delay: index * 0.07 + 0.04,
    },
  }),
};

const contentVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.26,
      ease: easeOut,
      delay: index * 0.07 + 0.08,
    },
  }),
};

export default function ThreeColumnGrid({
  data = { cards: [], headingBlock: null },
}) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, inViewOptions);
  const headingBlock = data.headingBlock ?? null;
  const showActions = data.showActions ?? headingBlock?.showActions ?? false;
  const hasHeadingBlock = Boolean(headingBlock?.items?.length);
  const animateState = isInView ? "visible" : "hidden";

  return (
    <section ref={sectionRef} className="threeColumnGrid">
      {hasHeadingBlock ? (
        <Headingblock
          align={headingBlock.align ?? "center"}
          className="threeColumnGrid__heading-block"
          headingTag="h2"
          animate={headingBlock.animate !== false}
          showActions={showActions || Boolean(headingBlock.actions?.length)}
          items={headingBlock.items.map((item, index) =>
            index === 0 && headingBlock.actions?.length
              ? { ...item, actions: item.actions ?? headingBlock.actions }
              : item
          )}
        />
      ) : null}
      <div className="container">
        <div className="gridWrapper">
          {(data.cards ?? []).map((item, index) => (
            <motion.div
              key={item.id ?? index}
              className="gridCard-item"
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate={animateState}
            >
              <Link href={item.link ?? "#"} className="gridCard">
                <motion.div
                  className="imageWrap"
                  custom={index}
                  variants={imageVariants}
                  initial="hidden"
                  animate={animateState}
                >
                  <Image
                    src={item.image}
                    alt={
                      item.largeTitle ??
                      item.place ??
                      item.title ??
                      item.date ??
                      item.description ??
                      ""
                    }
                    width={500}
                    height={500}
                    className="cardImage"
                  />
                </motion.div>

                <motion.div
                  className="cardContent"
                  custom={index}
                  variants={contentVariants}
                  initial="hidden"
                  animate={animateState}
                >
                  <span className="gridCard__accent" aria-hidden="true" />
                  {item.date ? (
                    <span className="gridCard__date">{item.date}</span>
                  ) : null}

                  {item.largeTitle ? (
                    <p className="gridCard__large-title">{item.largeTitle}</p>
                  ) : null}
                  {item.place ? (
                    <span className="gridCard__place">{item.place}</span>
                  ) : null}
                  {item.title ? (
                    <p className="gridCard__title">{item.title}</p>
                  ) : null}
                  {item.description ? (
                    <p className="gridCard__description">{item.description}</p>
                  ) : null}
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
