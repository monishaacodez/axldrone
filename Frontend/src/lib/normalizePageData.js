import { extractPageHeadFields } from "./pageHeadFields";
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

const EMPTY_BANNER = { title: "", lead: "", image: "", imageAlt: "" };

/**
 * @param {unknown} raw
 */
function normalizeBannerSection(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return EMPTY_BANNER;

  const imageMedia = m.Image || m.image;
  const title = pickText(m, ["Title", "title"]);
  const lead = pickText(m, ["Description", "description"]);
  const image = resolveMediaUrl(imageMedia) || "";
  const imageAlt =
    pickText(m, ["ImageAlt", "imageAlt"]) ||
    resolveMediaAlt(imageMedia) ||
    "";

  if (!title && !lead && !image) return EMPTY_BANNER;
  return { title, lead, image, imageAlt };
}

/**
 * @param {Record<string, unknown>} block
 */
function normalizeBlock(block) {
  const type = block?.__component;
  if (!type) return null;

  switch (type) {
    case "page.banner-section": {
      const banner = normalizeBannerSection(block);
      if (!banner.title && !banner.lead && !banner.image) return null;
      return { type, data: banner };
    }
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
export function normalizePageData(doc) {
  if (!doc || typeof doc !== "object") {
    return {
      slug: "",
      title: "",
      banner: EMPTY_BANNER,
      blocks: [],
      seo: null,
      ...extractPageHeadFields(doc),
    };
  }

  const slug = typeof doc.slug === "string" ? doc.slug.trim() : "";
  const title = typeof doc.title === "string" ? doc.title.trim() : "";
  const banner = normalizeBannerSection(doc.banner);
  const blocksRaw = Array.isArray(doc.Blocks) ? doc.Blocks : [];
  const blocks = blocksRaw.map(normalizeBlock).filter(Boolean);

  return {
    slug,
    title,
    banner,
    blocks,
    seo: doc.seo ?? null,
    ...extractPageHeadFields(doc),
  };
}
