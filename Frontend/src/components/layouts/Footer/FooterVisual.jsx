"use client";

import { useLayoutEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/** Footer scroll parallax — translateY + scale on bg, translateY on figure. */
export const FOOTER_BG_Y = { start: -100, mid: -57.1861, end: 100 };
export const FOOTER_FIGURE_Y = { start: 150, mid: 117.89, end: 0 };
export const FOOTER_BG_SCALE = 1.2;

const SCROLL_OFFSET = ["start end", "end end"];
const PROGRESS_STOPS = [0, 0.5, 1];

/**
 * @param {{ footerTargetId: string }} props
 */
export default function FooterVisual({ footerTargetId }) {
  const reduceMotion = useReducedMotion();
  const footerRef = useRef(/** @type {HTMLElement | null} */ (null));

  useLayoutEffect(() => {
    footerRef.current = footerTargetId
      ? document.getElementById(footerTargetId)
      : null;
  }, [footerTargetId]);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: SCROLL_OFFSET,
  });

  const bgY = useTransform(
    scrollYProgress,
    PROGRESS_STOPS,
    [FOOTER_BG_Y.start, FOOTER_BG_Y.mid, FOOTER_BG_Y.end],
  );

  const figureY = useTransform(
    scrollYProgress,
    PROGRESS_STOPS,
    [FOOTER_FIGURE_Y.start, FOOTER_FIGURE_Y.mid, FOOTER_FIGURE_Y.end],
  );

  const bgTransform = useTransform(
    bgY,
    (y) => `translateY(${y}px) scale(${FOOTER_BG_SCALE})`,
  );

  const figureTransform = useTransform(figureY, (y) =>
    Math.abs(y) < 0.001 ? "none" : `translateY(${y}px)`,
  );

  if (reduceMotion) {
    return (
      <div className="footer-visual" aria-hidden="true">
        <div className="footer-scene" aria-hidden="true" />
        <div
          className="footer-bg"
          aria-hidden="true"
          style={{ transform: "translateY(0px) scale(1)" }}
        />
        <div className="footer-bg__figure" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="footer-visual" aria-hidden="true">
      <div className="footer-scene" aria-hidden="true" />
      <motion.div
        className="footer-bg"
        aria-hidden="true"
        style={{ transform: bgTransform }}
      />
      <motion.div
        className="footer-bg__figure"
        aria-hidden="true"
        style={{ transform: figureTransform }}
      />
    </div>
  );
}
