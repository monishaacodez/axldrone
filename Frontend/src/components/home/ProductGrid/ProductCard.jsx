"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ActionButtons from "@/components/UI/ActionButton";

function visibleLinks(links) {
  if (!Array.isArray(links)) return [];
  return links.filter(
    (l) => l && typeof l.text === "string" && l.text.trim(),
  );
}

export default function ProductCard({
  title,
  desc,
  image,
  imageAlt,
  links = [],
  variant = "small",
  theme = "dark",
}) {
  if (!image) return null;

  const imgAlt =
    typeof imageAlt === "string" && imageAlt.trim() ? imageAlt.trim() : "";
  const size = variant === "large" ? "large" : "small";
  const actionLinks = visibleLinks(links);

  return (
    <div className={`product-card ${size} ${theme}`}>
      <motion.div
        className="bg-img"
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1.0 }}
        viewport={{ once: false }}
        transition={{
          duration: 6,
          ease: "easeOut",
        }}
      >
        <Image
          src={image}
          alt={imgAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={size === "large"}
        />
      </motion.div>
      <motion.div
        className="overlay"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}

        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        {title ? (
          <motion.div
            className="product_title"
            variants={{
              hidden: { y: 40, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.5 }}
          >
            {title}
          </motion.div>
        ) : null}

        {desc ? (
          <motion.div
            className="product-desc"
            variants={{
              hidden: { y: 40, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.5 }}
          >
            {desc}
          </motion.div>
        ) : null}

        {actionLinks.length > 0 ? (
          <motion.div
            className="actions"
            variants={{
              hidden: { y: 40, opacity: 0 },
              visible: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.4 }}
          >
            <ActionButtons actions={actionLinks} />
          </motion.div>
        ) : null}

      </motion.div>
    </div>
  );
}