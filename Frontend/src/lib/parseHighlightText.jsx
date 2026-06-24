import { Fragment } from "react";

/**
 * Turns `Hello {World}` into React children with a highlighted wrapper (default: span.highlight).
 * Multiple segments supported. Unclosed `{` is left as literal text. Empty `{}` yields an empty wrapper.
 *
 * @param {unknown} text
 * @param {{ highlightClassName?: string, highlightTag?: keyof JSX.IntrinsicElements }} [options]
 * @returns {import("react").ReactNode[]}
 */
export function parseHighlightText(text, options = {}) {
  const { highlightClassName = "highlight", highlightTag = "span" } = options;
  const HighlightTag = highlightTag;
  const s = text == null ? "" : String(text);
  if (!s) return [];

  const parts = s.split(/\{(.*?)\}/);
  return parts.map((part, index) => {
    if (index % 2 === 1) {
      const className = highlightClassName?.trim() ? highlightClassName : undefined;
      return (
        <HighlightTag key={`h-${index}`} className={className}>
          {part}
        </HighlightTag>
      );
    }
    return part;
  });
}

/**
 * @param {unknown} text
 * @param {{ highlightClassName?: string, highlightTag?: keyof JSX.IntrinsicElements }} [options]
 */
export function renderHighlightText(text, options = {}) {
  const nodes = parseHighlightText(text, options);
  if (nodes.length === 0) return null;
  return (
    <>
      {nodes.map((node, i) => (
        <Fragment key={i}>{node}</Fragment>
      ))}
    </>
  );
}
