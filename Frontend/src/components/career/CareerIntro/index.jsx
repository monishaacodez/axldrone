"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import "./_career-intro.scss";

export default function CareerIntro({
  eyebrow = "",
  title = "",
  body = "",
  imageSrc = "",
  imageEnabled = false,
  imageAlt = "",
}) {
  const imageContainerRef = useRef(null);
  const showImage = imageEnabled && Boolean(imageSrc);

  const { scrollYProgress } = useScroll({
    ...(showImage ? { target: imageContainerRef } : {}),
    offset: ["start end", "end start"],
  });

  const zoomScale = useSpring(
    useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.06, 1]),
    {
      stiffness: 120,
      damping: 24,
      mass: 0.2,
    }
  );

  if (!eyebrow && !title && !body && !showImage) {
    return null;
  }

  return (
    <section className="career-intro">
      <div className="container">
        {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
        <div className="grid-wrap">
          {title ? (
            <motion.div
              className="text-col"
              variants={{
                hidden: { y: 40, opacity: 0 },
                visible: { y: 0, opacity: 1 },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="intro-heading">{title}</h2>
            </motion.div>
          ) : null}
          {body ? (
            <motion.div
              className="copy-col"
              variants={{
                hidden: { y: 40, opacity: 0 },
                visible: { y: 0, opacity: 1 },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5 }}
            >
              <p className="intro-body">{body}</p>
            </motion.div>
          ) : null}
        </div>
      </div>
      {showImage ? (
        <div className="intro-image-wrap" ref={imageContainerRef}>
          <div className="intro-image">
            <motion.div
              className="intro-image-zoom"
              style={{ scale: zoomScale }}
            >
              {/* <Image
                src={imageSrc}
                alt={imageAlt || title || ""}
                fill
                sizes="(max-width: 768px) 100vw, 1200px"
                style={{ objectFit: "cover" }}
              /> */}
               <Image
                src={imageSrc}
                alt={imageAlt || title || ""}
                width={1920}
                height={1080}
                sizes="100vw"
                className="intro-image-img"
              />
            </motion.div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
