import { extractPageHeadFields } from "./pageHeadFields";
import { resolveMediaAlt, resolveMediaUrl } from "./normalizeGlobal";
import { normalizeCareerBanner } from "./normalizeCareerBanner";
import { flattenStrapiComponent } from "./strapiDocument";
import {
  normalizeCtaBanner,
} from "./normalizeProduct";

function pickText(obj, keys) {
  if (!obj || typeof obj !== "object") return "";
  for (const key of keys) {
    const v = obj?.[key];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

function normalizeSplitReveal(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const headlineText = pickText(m, ["HeadlineText", "headlineText", "text", "Text"]);
  if (!headlineText) return null;
  return {
    headlineText,
    showHeading: Boolean(m.showHeading),
  };
}

function normalizeIntro(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const imageRaw = m.Image || m.image;
  const eyebrow = pickText(m, ["Eyebrow", "eyebrow"]);
  const title = pickText(m, ["Title", "title"]);
  const body = pickText(m, ["Body", "body", "Description", "description"]);
  const image = resolveMediaUrl(imageRaw) || "";
  if (!eyebrow && !title && !body && !image) return null;
  return {
    eyebrow,
    title,
    body,
    image,
    imageEnabled: Boolean(image),
    imageAlt:
      pickText(m, ["ImageAlt", "imageAlt"]) || resolveMediaAlt(imageRaw) || "",
  };
}

function normalizeOpenPositions(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  return {
    title: pickText(m, ["Title", "title"]),
    description: pickText(m, ["Description", "description"]),
  };
}

function normalizeBlock(block) {
  const type = block?.__component;
  if (!type) return null;
  switch (type) {
    case "career.banner-section":
      return { type, data: normalizeCareerBanner(block) };
    case "career.split-reveal-block":
      return { type, data: normalizeSplitReveal(block) };
    case "career.intro-section":
      return { type, data: normalizeIntro(block) };
    case "career.open-positions-section":
      return { type, data: normalizeOpenPositions(block) };
    case "product.cta-banner-block":
      return { type, data: normalizeCtaBanner(block) };
    case "shared.content-html": {
      const html =
        typeof block.htmlData === "string" ? block.htmlData.trim() : "";
      if (!html) return null;
      return { type, data: html };
    }
    default:
      return null;
  }
}

/**
 * @param {Record<string, unknown>} doc
 */
export function normalizeCareerData(doc) {
  if (!doc || typeof doc !== "object") {
    return {
      title: "",
      slug: "",
      metaKeywords: "",
      seo: null,
      blocks: [],
      customCss: "",
    };
  }

  const blocksRaw = Array.isArray(doc.Blocks) ? doc.Blocks : [];
  const blocks = blocksRaw.map(normalizeBlock).filter((block) => block?.data);

  return {
    title: pickText(doc, ["title", "Title"]),
    slug: pickText(doc, ["slug", "Slug"]),
    seo: doc.seo || null,
    blocks,
    ...extractPageHeadFields(doc),
  };
}
