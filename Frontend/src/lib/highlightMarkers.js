/**
 * Converts legacy Strapi "split highlight" triples into one line using `{highlight}` markers.
 * Mirrors previous HighlightLine spacing: single spaces between non-empty parts.
 *
 * @param {unknown} before
 * @param {unknown} highlight
 * @param {unknown} after
 * @returns {string}
 */
export function mergeLegacySplitToMarker(before, highlight, after) {
  const bRaw = before == null ? "" : String(before);
  const hRaw = highlight == null ? "" : String(highlight).trim();
  const aRaw = after == null ? "" : String(after);
  const pieces = [];
  if (bRaw.trim()) pieces.push(bRaw.replace(/\s+$/, ""));
  if (hRaw) pieces.push(`{${hRaw}}`);
  if (aRaw.trim()) pieces.push(aRaw.replace(/^\s+/, ""));
  return pieces.join(" ");
}

/**
 * Prefer a saved single-field headline; otherwise build from legacy Strapi fields (if still present).
 *
 * @param {{ headlineText?: unknown, beforeHighlight?: unknown, highlightedText?: unknown, afterHighlight?: unknown }} block
 * @param {(v: unknown) => string} [asPlain] optional rich-text → plain (defaults to String trim)
 */
export function resolveHeadlineTextFromBlock(block, asPlain = (v) => (v == null ? "" : String(v).trim())) {
  const single = asPlain(block?.headlineText);
  if (single) return single;
  const hi =
    typeof block?.highlightedText === "string"
      ? block.highlightedText.trim()
      : asPlain(block?.highlightedText);
  return mergeLegacySplitToMarker(asPlain(block?.beforeHighlight), hi, asPlain(block?.afterHighlight)).trim();
}

/**
 * `blocks.split-reveal-section` (home, software): when `isHeading` is false, subHead/description
 * must not render even if Strapi still stores them from an earlier save.
 *
 * @param {Record<string, unknown>} block
 * @param {(v: unknown) => string} asPlain
 */
export function mapSplitRevealSectionBlock(block, asPlain = (v) => (v == null ? "" : String(v).trim())) {
  const isHeading = block?.isHeading === true;
  const subHead =
    isHeading && typeof block?.subHead === "string" ? block.subHead.trim() : "";
  const description = isHeading ? asPlain(block?.description) : "";
  const headlineText = resolveHeadlineTextFromBlock(block, asPlain);
  return { isHeading, subHead, headlineText, description };
}

/**
 * @param {{ introLine?: unknown, beforeHighlight?: unknown, highlightedText?: unknown, afterHighlight?: unknown }} block
 * @param {(v: unknown) => string} [asPlain]
 */
export function resolveIntroLineFromBlock(block, asPlain = (v) => (v == null ? "" : String(v).trim())) {
  const single = asPlain(block?.introLine);
  if (single) return single;
  const hi =
    typeof block?.highlightedText === "string"
      ? block.highlightedText.trim()
      : asPlain(block?.highlightedText);
  return mergeLegacySplitToMarker(asPlain(block?.beforeHighlight), hi, asPlain(block?.afterHighlight)).trim();
}

/**
 * Story tab: legacy had only highlight + after (no "before").
 *
 * @param {{ tabLabel?: unknown, highlightedText?: unknown, afterHighlight?: unknown }} item
 * @param {(v: unknown) => string} [asPlain]
 */
export function resolveTabLabelFromStoryItem(item, asPlain = (v) => (v == null ? "" : String(v).trim())) {
  const single = asPlain(item?.tabLabel);
  if (single) return single;
  const hi =
    typeof item?.highlightedText === "string"
      ? item.highlightedText.trim()
      : asPlain(item?.highlightedText);
  return mergeLegacySplitToMarker("", hi, asPlain(item?.afterHighlight)).trim();
}
