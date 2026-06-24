import { resolveMediaAlt, resolveMediaUrl } from "./normalizeGlobal";
import { flattenStrapiComponent } from "./strapiDocument";

function pickText(obj, keys) {
  if (!obj || typeof obj !== "object") return "";
  for (const key of keys) {
    const v = obj?.[key];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

function normalizeButton(raw) {
  const b = flattenStrapiComponent(raw);
  if (!b || typeof b !== "object") return null;
  const text = pickText(b, ["text", "Text"]);
  const link = pickText(b, ["link", "Link", "url", "href"]);
  if (!text) return null;
  return {
    text,
    link,
    type: pickText(b, ["type", "Type"]) || "link",
    variant: pickText(b, ["variant", "Variant"]) || "orange-border",
    openInNewTab: Boolean(b.openInNewTab ?? b.OpenInNewTab),
  };
}

function resolveBannerButton(m) {
  const candidates = [m.Button, m.button];
  const buttonsArray = m.buttons ?? m.Buttons;
  if (Array.isArray(buttonsArray)) {
    candidates.push(...buttonsArray);
  }

  for (const raw of candidates) {
    if (raw == null) continue;
    if (Array.isArray(raw)) {
      for (const item of raw) {
        const btn = normalizeButton(item);
        if (btn) return btn;
      }
    } else {
      const btn = normalizeButton(raw);
      if (btn) return btn;
    }
  }
  return null;
}

/**
 * Normalizes career.banner-section. Returns null when there is nothing to render.
 * @param {unknown} raw
 */
export function normalizeCareerBanner(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const imageRaw = m.Image || m.image;
  const image = resolveMediaUrl(imageRaw) || "";
  const title = pickText(m, ["Title", "title"]);
  const description = pickText(m, ["Description", "description"]);
  const button = resolveBannerButton(m);
  const imageAlt =
    pickText(m, ["ImageAlt", "imageAlt"]) || resolveMediaAlt(imageRaw) || "";

  if (!title && !description && !image && !button) return null;

  return {
    title,
    description,
    image,
    imageAlt,
    imageEnabled: Boolean(image),
    button,
  };
}
