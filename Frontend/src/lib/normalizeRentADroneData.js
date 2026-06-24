import { extractPageHeadFields } from "./pageHeadFields";
import { resolveMediaAlt, resolveMediaUrl } from "./normalizeGlobal";
import { normalizeCtaBanner } from "./normalizeProduct";
import { flattenStrapiComponent } from "./strapiDocument";
import {
  BENTO_LAYOUT_BY_SLOT,
  BENTO_SLOT_ORDER,
  RENT_DRONE_BOTTOM_BANNER_ACTION_STYLES,
  RENT_DRONE_INTRO_ACTION_STYLE,
} from "./rentDrone/bentoLayout";

function pickText(obj, keys) {
  if (!obj || typeof obj !== "object") return "";
  for (const key of keys) {
    const v = obj?.[key];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

function normalizeSimpleButton(raw, styleOverrides) {
  const a = flattenStrapiComponent(raw);
  if (!a) return null;
  const text = pickText(a, ["text", "Text"]);
  const link = pickText(a, ["link", "Link"]);
  if (!text || !link) return null;
  return {
    ...styleOverrides,
    text,
    link,
    openInNewTab: Boolean(a.openInNewTab ?? a.OpenInNewTab),
  };
}

function normalizeIntroActions(raw) {
  const items = Array.isArray(raw) ? raw : [];
  return items
    .map((row) => normalizeSimpleButton(row, RENT_DRONE_INTRO_ACTION_STYLE))
    .filter(Boolean);
}

function normalizeBottomBannerActions(raw) {
  const items = Array.isArray(raw) ? raw : [];
  return items
    .map((row, index) => {
      const style =
        RENT_DRONE_BOTTOM_BANNER_ACTION_STYLES[index] ||
        RENT_DRONE_BOTTOM_BANNER_ACTION_STYLES[0];
      return normalizeSimpleButton(row, style);
    })
    .filter(Boolean);
}

function normalizeBentoItem(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const layoutSlot = pickText(m, ["layoutSlot", "LayoutSlot"]);
  const layout = BENTO_LAYOUT_BY_SLOT[layoutSlot];
  if (!layout) return null;

  if (layout.type === "cta") {
    const icon = resolveMediaUrl(m.icon ?? m.Icon) || "";
    const title = pickText(m, ["title", "Title"]);
    const desc = pickText(m, ["description", "Description", "desc", "Desc"]);
    if (!title && !desc && !icon) return null;
    return {
      id: layoutSlot,
      layoutSlot,
      type: "cta",
      size: layout.size,
      gridArea: layout.gridArea,
      icon,
      title,
      desc,
    };
  }

  const image = resolveMediaUrl(m.image ?? m.Image);
  if (!image) return null;

  return {
    id: layoutSlot,
    layoutSlot,
    type: "image",
    size: layout.size,
    gridArea: layout.gridArea,
    image,
    alt:
      pickText(m, ["imageAlt", "ImageAlt"]) ||
      resolveMediaAlt(m.image ?? m.Image) ||
      "",
  };
}

function sortBentoItems(items) {
  return [...items].sort((a, b) => {
    const ai = BENTO_SLOT_ORDER.indexOf(a.layoutSlot);
    const bi = BENTO_SLOT_ORDER.indexOf(b.layoutSlot);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });
}

function normalizeIntro(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const heading = pickText(m, ["Heading", "heading"]);
  const desc = pickText(m, ["Description", "description"]);
  const actions = normalizeIntroActions(m.Actions ?? m.actions);
  const bentoRaw = m.BentoItems ?? m.bentoItems ?? [];
  const bentoItems = sortBentoItems(
    (Array.isArray(bentoRaw) ? bentoRaw : [])
      .map(normalizeBentoItem)
      .filter(Boolean)
  );

  if (!heading && !desc && !actions.length && !bentoItems.length) return null;

  return {
    header: {
      heading,
      desc,
      actions,
    },
    bentoItems,
  };
}

function normalizeSplitReveal(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const textBefore = pickText(m, ["TextBefore", "textBefore"]);
  const highlight = pickText(m, ["Highlight", "highlight"]);
  const textAfter = pickText(m, ["TextAfter", "textAfter"]);

  if (!textBefore && !highlight && !textAfter) return null;

  return {
    textBefore,
    highlight,
    textAfter,
    showHeading: Boolean(m.showHeading),
  };
}

function normalizeServiceItem(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const id = pickText(m, ["itemKey", "ItemKey"]);
  const title = pickText(m, ["title", "Title"]);
  const desc = pickText(m, ["description", "Description", "desc"]);
  const image = resolveMediaUrl(m.image ?? m.Image);
  const href = pickText(m, ["link", "Link", "href"]);

  if (!image) return null;
  if (!title && !desc) return null;

  return {
    id: id || title,
    title,
    desc,
    image,
    href,
  };
}

function normalizeServices(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const itemsRaw = m.Items ?? m.items ?? [];
  const items = (Array.isArray(itemsRaw) ? itemsRaw : [])
    .map(normalizeServiceItem)
    .filter(Boolean);

  if (!items.length) return null;
  return { items };
}

function normalizeTextBlock(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const heading = pickText(m, ["Heading", "heading"]);
  const paragraphsRaw = m.Paragraphs ?? m.paragraphs ?? [];
  const body = (Array.isArray(paragraphsRaw) ? paragraphsRaw : [])
    .map((row) => {
      const line = flattenStrapiComponent(row) || row;
      return pickText(line, ["text", "Text"]);
    })
    .filter(Boolean);

  if (!heading && !body.length) return null;
  return { heading, body };
}

function normalizeBottomBanner(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const imageSrc = resolveMediaUrl(m.Image ?? m.image);
  const logoSrc = resolveMediaUrl(m.Logo ?? m.logo);
  const imageAlt = pickText(m, ["ImageAlt", "imageAlt"]);
  const heading = pickText(m, ["Heading", "heading"]);
  const actions = normalizeBottomBannerActions(m.Actions ?? m.actions);

  if (!imageSrc && !heading && !logoSrc && !actions.length) return null;

  return {
    imageSrc,
    imageAlt,
    logoSrc,
    heading,
    actions,
  };
}

function normalizeBlock(block) {
  const type = block?.__component;
  if (!type) return null;

  switch (type) {
    case "rent-drone.intro-section":
      return { type, data: normalizeIntro(block) };
    case "rent-drone.split-reveal-block":
      return { type, data: normalizeSplitReveal(block) };
    case "rent-drone.services-section":
      return { type, data: normalizeServices(block) };
    case "rent-drone.text-block-section":
      return { type, data: normalizeTextBlock(block) };
    case "rent-drone.bottom-banner-section":
      return { type, data: normalizeBottomBanner(block) };
    case "product.cta-banner-block":
      return { type, data: normalizeCtaBanner(block) };
    default:
      return null;
  }
}

/**
 * @param {Record<string, unknown> | null} doc
 */
export function normalizeRentADroneData(doc) {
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
