"use client";

import "./_view360.scss";

/**
 * Static product image inside the same frame/layout as View360 (no 360° library).
 * @param {{ src: string, alt?: string }} props
 */
export default function View360Static({ src, alt = "" }) {
  const imageSrc = typeof src === "string" ? src.trim() : "";
  if (!imageSrc) return null;

  return (
    <div className="view360-section view360-section--static-only" aria-label="Product view">
      <div className="view360-card">
        <div className="view360-frame">
          <div className="view360-canvas view360-canvas--poster">
            <img
              className="view360-poster"
              src={imageSrc}
              alt={alt}
              draggable={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
