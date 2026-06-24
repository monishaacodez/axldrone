/** Valid heading tags for content detail (banner uses h1 separately). */
export const CONTENT_DETAIL_HEADING_TAGS = new Set([
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
]);

export function resolveContentDetailHeadingTag(tag, fallback = "h2") {
  return CONTENT_DETAIL_HEADING_TAGS.has(tag) ? tag : fallback;
}

/**
 * Resolve title/subtitle tags from block fields, then section config, then fallbacks.
 *
 * Per-block overrides (any h1–h6):
 * - titleTag / headingTag
 * - subtitleTag / subtitleHeadingTag
 */
export function getContentDetailBlockHeadingTags(
  block,
  sectionHeadings = {},
  { titleKey, subtitleKey, titleFallback = "h2", subtitleFallback = "h3" } = {}
) {
  const configTitle =
    titleKey && sectionHeadings[titleKey] != null
      ? sectionHeadings[titleKey]
      : undefined;
  const configSubtitle =
    subtitleKey && sectionHeadings[subtitleKey] != null
      ? sectionHeadings[subtitleKey]
      : undefined;

  return {
    titleTag: block?.titleTag ?? block?.headingTag ?? configTitle ?? titleFallback,
    subtitleTag:
      block?.subtitleHeadingTag ??
      block?.subtitleTag ??
      configSubtitle ??
      subtitleFallback,
  };
}
