import { resolveMediaAlt, resolveMediaUrl } from "./normalizeGlobal";
import { normalizeSingleBlock } from "./normalizeProduct";
import { flattenStrapiComponent } from "./strapiDocument";

function normalizePartnerLogo(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const src = resolveMediaUrl(m.logo);
  if (!src) return null;
  const alt =
    (typeof m.logoAlt === "string" && m.logoAlt.trim()) ||
    resolveMediaAlt(m.logo) ||
    "";
  const id = m.id != null ? String(m.id) : undefined;
  const link = typeof m.Link === "string" ? m.Link.trim() : "";
  return { id, src, alt, link };
}

/**
 * @param {unknown} raw Strapi `partner.partner-section`
 */
export function normalizePartnerSection(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const heading = typeof m.title === "string" ? m.title.trim() : "";
  const desc =
    typeof m.description === "string" ? m.description.trim() : "";
  const imageSrc = resolveMediaUrl(m.image);
  const imageAlt =
    (typeof m.imageAlt === "string" && m.imageAlt.trim()) ||
    resolveMediaAlt(m.image) ||
    "";
  const flatImage = flattenStrapiComponent(m.image);

  /** @type {{ heading?: string, desc?: string, image?: { src: string, alt?: string, width?: number, height?: number } }} */
  const intro = {};
  if (heading) intro.heading = heading;
  if (desc) intro.desc = desc;
  if (imageSrc) {
    intro.image = {
      src: imageSrc,
      alt: imageAlt,
      width:
        typeof flatImage?.width === "number" ? flatImage.width : undefined,
      height:
        typeof flatImage?.height === "number" ? flatImage.height : undefined,
    };
  }

  const logosRaw = Array.isArray(m.logos) ? m.logos : [];
  const logos = logosRaw.map(normalizePartnerLogo).filter(Boolean);

  if (!intro.heading && !intro.desc && !intro.image && logos.length === 0) {
    return null;
  }

  return { intro, logos };
}

function normalizePartnerPdbVariant(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const slug = typeof m.slug === "string" ? m.slug.trim() : "";
  const label = typeof m.label === "string" ? m.label.trim() : "";
  if (!slug || !label) return null;

  const blocks = normalizePartnerBlocksList(m.Blocks || m.blocks);

  return {
    id: slug,
    label,
    blocks,
  };
}

/**
 * @param {unknown} raw Strapi `product.pdb-section` block
 */
export function normalizePartnerPdbSection(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const variantsRaw = Array.isArray(m.variants) ? m.variants : [];
  const variants = variantsRaw.map(normalizePartnerPdbVariant).filter(Boolean);
  if (variants.length === 0) return null;

  return { variants };
}

/**
 * @param {unknown} raw Strapi `product.pdb-single-section` block
 */
export function normalizePartnerPdbSingleSection(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const blocks = normalizePartnerBlocksList(m.Blocks || m.blocks);
  if (blocks.length === 0) return null;

  return { blocks };
}

/**
 * @param {unknown} block
 */
export function normalizePartnerSingleBlock(block) {
  const type = block?.__component;
  if (!type || typeof type !== "string") return null;

  switch (type) {
    case "partner.partner-section":
      return { type, data: normalizePartnerSection(block) };
    case "product.pdb-section":
      return { type, data: normalizePartnerPdbSection(block) };
    case "product.pdb-single-section":
      return { type, data: normalizePartnerPdbSingleSection(block) };
    case "shared.content-html":
      return {
        type,
        data:
          typeof block.htmlData === "string" ? block.htmlData.trim() : "",
      };
    default:
      return normalizeSingleBlock(block);
  }
}

/**
 * @param {unknown[]} blocks
 * @returns {Array<{ type: string, data: unknown }>}
 */
export function normalizePartnerBlocksList(blocks) {
  if (!Array.isArray(blocks)) return [];
  return blocks.map(normalizePartnerSingleBlock).filter((block) => block?.data);
}

/**
 * @param {Record<string, unknown>} doc
 */
export function normalizePartnerBanner(doc) {
  if (!doc || typeof doc !== "object") return null;

  const title =
    typeof doc.bannerTitle === "string" ? doc.bannerTitle.trim() : "";
  const bannerLead =
    typeof doc.bannerDescription === "string"
      ? doc.bannerDescription.trim()
      : "";
  const src = resolveMediaUrl(doc.bannerImage);
  const imageAlt =
    (typeof doc.bannerImageAlt === "string" && doc.bannerImageAlt.trim()) ||
    resolveMediaAlt(doc.bannerImage) ||
    "";

  const lead = bannerLead;
  if (!title && !lead && !src) return null;

  return {
    title,
    lead,
    image: src || "",
    imageAlt,
  };
}

/**
 * @param {Record<string, unknown>} doc
 * @param {string} [pdbVariantSlugFromUrl]
 * @param {string} [pageSlugFallback]
 */
export function normalizePartnerDocument(
  doc,
  pdbVariantSlugFromUrl = "",
  pageSlugFallback = "",
) {
  if (!doc || typeof doc !== "object") {
    return {
      slug: "",
      banner: null,
      blocks: [],
      title: "",
      pdbVariantSlug: "",
    };
  }

  const banner = normalizePartnerBanner(doc);
  const blocks = normalizePartnerBlocksList(doc.Blocks || doc.blocks);
  const title =
    typeof doc.bannerTitle === "string" ? doc.bannerTitle.trim() : "";
  const slug =
    (typeof doc.slug === "string" ? doc.slug.trim() : "") ||
    (typeof pageSlugFallback === "string" ? pageSlugFallback.trim() : "");

  const tab =
    typeof pdbVariantSlugFromUrl === "string"
      ? pdbVariantSlugFromUrl.trim()
      : "";

  return {
    slug,
    banner,
    blocks,
    title,
    pdbVariantSlug: tab,
  };
}
