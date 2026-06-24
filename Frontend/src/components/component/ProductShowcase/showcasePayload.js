/**
 * Normalized `product.showcase-section` / tab payload (from `normalizeShowcaseContent`).
 * @typedef {{
 *   watermarkText?: string;
 *   enable360?: boolean;
 *   staticImage?: string;
 *   imageAlt?: string;
 *   view360?: { imageListX?: string[]; amountX?: number; folder?: string; filenameX?: string } | null;
 * }} ShowcasePayload
 */

/**
 * @param {ShowcasePayload | null | undefined} data
 */
export function hasShowcasePayload(data) {
  if (!data || typeof data !== "object") return false;

  const watermark =
    typeof data.watermarkText === "string" && data.watermarkText.trim();
  const staticImage =
    typeof data.staticImage === "string" && data.staticImage.trim();
  const hasFrames =
    Boolean(data.enable360) &&
    data.view360 != null &&
    typeof data.view360 === "object" &&
    Array.isArray(data.view360.imageListX) &&
    data.view360.imageListX.length > 0;

  return Boolean(watermark || staticImage || hasFrames);
}

/**
 * Pick showcase fields from a tab object (flat or nested under `showcase`).
 * @param {Record<string, unknown> | null | undefined} source
 * @returns {ShowcasePayload | null}
 */
export function pickShowcasePayload(source) {
  if (!source || typeof source !== "object") return null;

  const nested = source.showcase;
  if (nested && typeof nested === "object") {
    return /** @type {ShowcasePayload} */ (nested);
  }

  return {
    watermarkText:
      typeof source.watermarkText === "string" ? source.watermarkText : "",
    enable360: Boolean(source.enable360),
    staticImage:
      typeof source.staticImage === "string" ? source.staticImage : "",
    imageAlt: typeof source.imageAlt === "string" ? source.imageAlt : "",
    view360:
      source.view360 && typeof source.view360 === "object"
        ? /** @type {ShowcasePayload['view360']} */ (source.view360)
        : null,
  };
}

/**
 * Safe props for ProductShowcase — never enables 360° without uploaded frames.
 * @param {ShowcasePayload | null | undefined} raw
 * @returns {ShowcasePayload | null}
 */
export function resolveShowcaseForRender(raw) {
  if (!raw || typeof raw !== "object") return null;

  const staticImage =
    typeof raw.staticImage === "string" ? raw.staticImage.trim() : "";
  const imageListX =
    raw.view360 &&
    typeof raw.view360 === "object" &&
    Array.isArray(raw.view360.imageListX)
      ? raw.view360.imageListX.filter(
          (url) => typeof url === "string" && url.trim(),
        )
      : [];
  const hasFrames = imageListX.length > 0;
  const enable360 = Boolean(raw.enable360) && hasFrames;

  return {
    watermarkText:
      typeof raw.watermarkText === "string" ? raw.watermarkText.trim() : "",
    enable360,
    staticImage,
    imageAlt: typeof raw.imageAlt === "string" ? raw.imageAlt.trim() : "",
    view360: enable360
      ? {
          ...raw.view360,
          imageListX,
          amountX: imageListX.length,
        }
      : null,
  };
}
