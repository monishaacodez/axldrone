import { extractPageHeadFields } from "./pageHeadFields";
import { resolveMediaAlt, resolveMediaUrl } from "./normalizeGlobal";
import { strapiRichTextToParagraphs } from "./richtext";
import { flattenStrapiComponent } from "./strapiDocument";
import {
  normalizeCtaBanner,
  normalizeLogoSlider,
} from "./normalizeProduct";

function pickText(obj, keys) {
  if (!obj || typeof obj !== "object") return "";
  for (const key of keys) {
    const v = obj?.[key];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

function mapProductAction(raw) {
  const a = flattenStrapiComponent(raw) || raw;
  if (!a || typeof a.text !== "string" || !a.text.trim()) return null;
  const linkRaw = typeof a.link === "string" ? a.link.trim() : "";
  const variantRaw = typeof a.variant === "string" ? a.variant.trim() : "";
  /** @type {Record<string, unknown>} */
  const item = {
    type: a.type,
    text: a.text.trim(),
    link: linkRaw,
    variant: variantRaw || "orange-border ",
    openInNewTab: Boolean(a.openInNewTab ?? a.OpenInNewTab),
  };
  const df =
    typeof a.downloadFilename === "string" && a.downloadFilename.trim()
      ? a.downloadFilename.trim()
      : "";
  if (df) item.download = df;
  return item;
}

function mapBenefitItem(raw) {
  const b = flattenStrapiComponent(raw) || raw;
  if (!b || typeof b !== "object") return null;
  const text = pickText(b, ["Text", "text"]);
  const icon = resolveMediaUrl(b.Image || b.image) || "";
  const iconAlt =
    pickText(b, ["ImageAlt", "imageAlt"]) ||
    resolveMediaAlt(b.Image || b.image) ||
    "";
  if (!text && !icon) return null;
  return { text, icon, iconAlt };
}

function normalizeImageBanner(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const image = resolveMediaUrl(m.Image || m.image) || "";
  if (!image) return null;
  const alt =
    pickText(m, ["ImageAlt", "imageAlt"]) ||
    resolveMediaAlt(m.Image || m.image) ||
    "";
  return { image, alt };
}

function normalizeTabView(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const label = pickText(m, ["Label", "label"]);
  const items = Array.isArray(m.Items || m.items) ? m.Items || m.items : [];
  const tabs = items
    .map((row, index) => {
      const r = flattenStrapiComponent(row) || row;
      if (!r) return null;
      const title = pickText(r, ["Title", "title"]);
      const body = pickText(r, ["Description", "description"]);
      const src = resolveMediaUrl(r.Image || r.image) || "";
      if (!title && !body && !src) return null;
      const alt =
        pickText(r, ["ImageAlt", "imageAlt"]) ||
        resolveMediaAlt(r.Image || r.image) ||
        "";
      return {
        id: r.id ?? r.documentId ?? `tab-${index}`,
        title,
        body,
        image: { src, alt },
      };
    })
    .filter(Boolean);
  if (!tabs.length) return null;
  return { label, tabs };
}

function normalizeFeatureProduct(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const heading = pickText(m, ["Title", "title"]);
  const desc = pickText(m, ["Description", "description"]);
  const cardsRaw = Array.isArray(m.Card || m.card) ? m.Card || m.card : [];
  const rows = cardsRaw
    .map((row, index) => {
      const r = flattenStrapiComponent(row) || row;
      if (!r) return null;
      const title = pickText(r, ["Title", "title"]);
      const body = pickText(r, ["Description", "description"]);
      const src = resolveMediaUrl(r.Image || r.image) || "";
      const alt =
        pickText(r, ["ImageAlt", "imageAlt"]) ||
        resolveMediaAlt(r.Image || r.image) ||
        "";
      const action = mapProductAction(r.Button || r.button);
      if (!title && !body && !src && !action) return null;
      return {
        id: r.id ?? r.documentId ?? `feature-${index}`,
        heading: title,
        body,
        image: { src, alt },
        actions: action ? [action] : [],
      };
    })
    .filter(Boolean);
  if (!rows.length && !heading && !desc) return null;
  return {
    headingBlock:
      heading || desc ? { align: "center", items: [{ heading, desc }] } : null,
    rows,
  };
}

function normalizeFullWidthSlider(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const title = pickText(m, ["Title", "title"]);
  const description = pickText(m, ["Description", "description"]);
  const action = mapProductAction(m.Button || m.button);
  const sliderRaw = Array.isArray(m.Slider || m.slider)
    ? m.Slider || m.slider
    : [];
  const slides = sliderRaw
    .map((row, index) => {
      const r = flattenStrapiComponent(row) || row;
      if (!r) return null;
      const video = resolveMediaUrl(r.Video || r.video) || "";
      const titleText = pickText(r, ["Text", "text"]);
      if (!video && !titleText) return null;
      return {
        id: r.id ?? r.documentId ?? `slide-${index}`,
        video,
        title: titleText,
      };
    })
    .filter(Boolean);
  if (!slides.length && !title && !description && !action) return null;
  const headingBlock =
    title || description || action
      ? {
          align: "center",
          items: [{ heading: title, desc: description }],
          actions: action ? [action] : [],
        }
      : null;
  return { headingBlock, slides };
}

function normalizeMediaContainer(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const image = resolveMediaUrl(m.Image || m.image) || "";
  const alt =
    pickText(m, ["ImageAlt", "imageAlt"]) ||
    resolveMediaAlt(m.Image || m.image) ||
    "";
  const heading = pickText(m, ["Title", "title"]);
  const paragraphs = strapiRichTextToParagraphs(m.Description ?? m.description);
  const description = paragraphs.join("\n\n");
  const action = mapProductAction(m.Button || m.button);
  if (!image && !heading && !description && !action) return null;
  return {
    image,
    alt,
    heading,
    description,
    paragraphs,
    actions: action ? [action] : [],
  };
}

function normalizeReadSection(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const heading = pickText(m, ["Title", "title"]);
  const desc = pickText(m, ["Description", "description"]);
  const items = Array.isArray(m.Items || m.items) ? m.Items || m.items : [];
  const cards = items
    .map((row, index) => {
      const r = flattenStrapiComponent(row) || row;
      if (!r) return null;
      const title = pickText(r, ["Title", "title"]);
      const date = pickText(r, ["Date", "date"]);
      const link = pickText(r, ["Link", "link"]);
      const image = resolveMediaUrl(r.Image || r.image) || "";
      if (!title && !date && !image) return null;
      return {
        id: r.id ?? r.documentId ?? `read-${index}`,
        title,
        date,
        link,
        image,
      };
    })
    .filter(Boolean);
  if (!cards.length && !heading && !desc) return null;
  return {
    headingBlock: heading || desc ? { items: [{ heading, desc }] } : null,
    cards,
  };
}

/**
 * @param {Record<string, unknown>} doc
 */
export function normalizeIndustryDocument(doc) {
  if (!doc || typeof doc !== "object") {
    return {
      slug: "",
      title: "",
      description: "",
      button: null,
      benefits: [],
      imageBanner: null,
      tabView: null,
      featureProduct: null,
      fullWidthSlider: null,
      mediaContainer: null,
      readSection: null,
      ctaBanner: null,
      logoSlider: null,
      blocks: [],
      customCss: "",
      customComponents: "",
    };
  }

  const slug = pickText(doc, ["slug", "Slug"]);
  const title = pickText(doc, ["Title", "title"]);
  const description = pickText(doc, ["Description", "description"]);
  const button = mapProductAction(doc.Button || doc.button);
  const benefitsRaw = Array.isArray(doc.BenefitItem || doc.benefitItem)
    ? doc.BenefitItem || doc.benefitItem
    : [];
  const benefits = benefitsRaw.map(mapBenefitItem).filter(Boolean);
  const findBlock = (componentName) =>
    doc.Blocks?.find((block) => block?.__component === componentName);

  const imageBanner = normalizeImageBanner(findBlock("industry.image-banner"));
  const tabView = normalizeTabView(findBlock("industry.tab-view-use-cases"));
  const featureProduct = normalizeFeatureProduct(
    findBlock("industry.feature-product"),
  );
  const fullWidthSlider = normalizeFullWidthSlider(
    findBlock("industry.full-width-slider"),
  );
  const mediaContainer = normalizeMediaContainer(
    findBlock("industry.media-container"),
  );
  const readSection = normalizeReadSection(findBlock("industry.read-section"));
  const ctaBanner = normalizeCtaBanner(findBlock("product.cta-banner-block"));
  const logoSlider = normalizeLogoSlider(
    findBlock("product.logo-slider-section"),
  );
  const customComponents = findBlock("shared.content-html")?.htmlData || "";

  const blocks = (Array.isArray(doc.Blocks) ? doc.Blocks : [])
    .map((block) => {
      const type = block?.__component;
      if (!type) return null;
      switch (type) {
        case "industry.image-banner":
          return { type, data: normalizeImageBanner(block) };
        case "industry.tab-view-use-cases":
          return { type, data: normalizeTabView(block) };
        case "industry.feature-product":
          return { type, data: normalizeFeatureProduct(block) };
        case "industry.full-width-slider":
          return { type, data: normalizeFullWidthSlider(block) };
        case "industry.media-container":
          return { type, data: normalizeMediaContainer(block) };
        case "industry.read-section":
          return { type, data: normalizeReadSection(block) };
        case "product.cta-banner-block":
          return { type, data: normalizeCtaBanner(block) };
        case "product.logo-slider-section":
          return { type, data: normalizeLogoSlider(block) };
        case "shared.content-html":
          return {
            type,
            data:
              typeof block.htmlData === "string" ? block.htmlData.trim() : "",
          };
        default:
          return null;
      }
    })
    .filter((block) => block?.data);

  return {
    slug,
    title,
    description,
    button,
    benefits,
    imageBanner,
    tabView,
    featureProduct,
    fullWidthSlider,
    mediaContainer,
    readSection,
    ctaBanner,
    logoSlider,
    blocks,
    customComponents,
    seo: doc.seo ?? null,
    ...extractPageHeadFields(doc),
  };
}
