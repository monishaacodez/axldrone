import { extractPageHeadFields } from "./pageHeadFields";
import { resolveMediaAlt, resolveMediaUrl } from "./normalizeGlobal";
import { flattenStrapiComponent } from "./strapiDocument";
import { normalizeCtaBanner } from "./normalizeProduct";

function pickText(obj, keys) {
  if (!obj || typeof obj !== "object") return "";
  for (const key of keys) {
    const v = obj?.[key];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

function normalizeTextLines(raw) {
  const items = Array.isArray(raw) ? raw : [];
  return items
    .map((row) => {
      const line = flattenStrapiComponent(row);
      const text = pickText(line, ["text", "Text"]);
      return text || null;
    })
    .filter(Boolean);
}

function normalizeInfoItem(raw) {
  const item = flattenStrapiComponent(raw);
  if (!item) return null;

  const itemType = pickText(item, ["itemType", "ItemType"]) || "address";
  const title = pickText(item, ["title", "Title"]);
  const lines = normalizeTextLines(item.lines ?? item.Lines);
  const linkValue = pickText(item, ["linkValue", "LinkValue"]);
  const linkText = pickText(item, ["linkText", "LinkText"]);

  if (!title) return null;

  if (itemType === "address") {
    if (!lines.length) return null;
    return { itemType, title, lines };
  }

  if (!linkText && !linkValue) return null;
  return { itemType, title, linkValue, linkText };
}

function normalizeLocationCard(raw) {
  const card = flattenStrapiComponent(raw);
  if (!card) return null;

  const title = pickText(card, ["title", "Title"]);
  const lines = normalizeTextLines(card.lines ?? card.Lines);
  if (!title || !lines.length) return null;

  return { title, lines };
}

function normalizeBanner(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const imageRaw = m.Image || m.image;
  const image = resolveMediaUrl(imageRaw) || "";
  const title = pickText(m, ["Title", "title"]);
  const description = pickText(m, ["Description", "description"]);
  const imageAlt =
    pickText(m, ["ImageAlt", "imageAlt"]) || resolveMediaAlt(imageRaw) || "";

  if (!title && !description && !image) return null;

  return {
    title,
    description,
    image,
    imageAlt,
    imageEnabled: Boolean(image),
  };
}

function normalizeMainSection(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const formHeading = pickText(m, ["FormHeading", "formHeading"]);
  const formSubheading = pickText(m, ["FormSubheading", "formSubheading"]);
  const mapLink = pickText(m, ["mapLink", "MapLink"]);
  const mapLinkText = pickText(m, ["mapLinkText", "MapLinkText"]);
  const infoItems = (Array.isArray(m.InfoItems ?? m.infoItems) ? m.InfoItems ?? m.infoItems : [])
    .map(normalizeInfoItem)
    .filter(Boolean);

  if (!formHeading && !formSubheading && !infoItems.length && !mapLink && !mapLinkText) {
    return null;
  }

  return { formHeading, formSubheading, mapLink, mapLinkText, infoItems };
}

function normalizeLocationsSection(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const locations = (Array.isArray(m.Locations ?? m.locations) ? m.Locations ?? m.locations : [])
    .map(normalizeLocationCard)
    .filter(Boolean);

  if (!locations.length) return null;

  return { locations };
}

function normalizeBlock(block) {
  const type = block?.__component;
  if (!type) return null;

  switch (type) {
    case "contact.banner-section":
      return { type, data: normalizeBanner(block) };
    case "contact.main-section":
      return { type, data: normalizeMainSection(block) };
    case "contact.locations-section":
      return { type, data: normalizeLocationsSection(block) };
    case "product.cta-banner-block":
      return { type, data: normalizeCtaBanner(block) };
    case "shared.content-html": {
      const html = typeof block.htmlData === "string" ? block.htmlData.trim() : "";
      if (!html) return null;
      return { type, data: html };
    }
    default:
      return null;
  }
}

/**
 * @param {Record<string, unknown> | null} doc
 */
export function normalizeContactData(doc) {
  if (!doc || typeof doc !== "object") {
    return {
      title: "",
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
    seo: doc.seo || null,
    blocks,
    ...extractPageHeadFields(doc),
  };
}
