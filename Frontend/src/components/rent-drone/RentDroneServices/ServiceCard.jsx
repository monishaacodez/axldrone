"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const easeSmooth = [0.16, 1, 0.3, 1];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: easeSmooth,
      delay: index * 0.12,
    },
  }),
};

const overlayVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: easeSmooth,
      delay: index * 0.12 + 0.15,
    },
  }),
};

export default function ServiceCard({ title, desc, image, href = "/contact", index = 0 }) {
  return (
    <motion.article
      className="service-card"
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <Link href={href} className="service-card__link">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="bg-img"
        />
        <motion.div
          className="overlay"
          custom={index}
          variants={overlayVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.35 }}
        >
          <span className="line" aria-hidden="true" />
          <div className="svc-title">{title}</div>
          <div className="svc-desc">{desc}</div>
        </motion.div>
      </Link>
    </motion.article>
  );
}
