"use client";

import { renderHighlightText } from "@/lib/parseHighlightText";

/**
 * Renders a single Strapi text field with `{highlight}` segments as `<span class="highlight">`.
 *
 * @param {{ text?: string, highlightClassName?: string }} props
 */
export default function HighlightLine({ text = "", highlightClassName = "highlight" }) {
  const s = String(text ?? "").trim();
  if (!s) return null;
  return renderHighlightText(s, { highlightClassName });
}
