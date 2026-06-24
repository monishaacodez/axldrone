import { extractPageHeadFields } from "./pageHeadFields";
import { resolveMediaUrl, resolveMediaAlt } from "./normalizeGlobal";
import { flattenStrapiComponent } from "./strapiDocument";
import { mergeLegacySplitToMarker } from "./highlightMarkers";
import { getStrapiBaseUrl } from "./strapi";

function pickUrl(media, urlField) {
  if (typeof media === "string") {
    const direct = media.trim();
    if (
      direct.startsWith("http://") ||
      direct.startsWith("https://") ||
      direct.startsWith("/")
    ) {
      if (direct.startsWith("/")) {
        const base = getStrapiBaseUrl();
        return base ? `${base}${direct}` : direct;
      }
      return direct;
    }
  }
  const fromMedia = resolveMediaUrl(media);
  if (fromMedia) return fromMedia;
  const u = typeof urlField === "string" ? urlField.trim() : "";
  return u || "";
}

/** Ordered image URLs from a Strapi multi-media field. */
function pickMediaList(media) {
  if (media == null) return [];
  let list = media;
  if (!Array.isArray(list)) {
    if (Array.isArray(list?.data)) list = list.data;
    else if (list?.data) list = [list.data];
    else list = [list];
  }
  const urls = [];
  for (const item of list) {
    const url = pickUrl(item, null);
    if (url) urls.push(url);
  }
  return urls;
}

/** Prefer explicit component alt; else Strapi media alternative text. */
function mergeAlt(explicit, media) {
  const s = typeof explicit === "string" ? explicit.trim() : "";
  if (s) return s;
  return resolveMediaAlt(media) || "";
}

/** Fixed ActionButton classes for product brochure download CTAs only. */
export const BROCHURE_DOWNLOAD_BUTTON_VARIANT = "orange-border file-download";

function withBrochureDownloadVariant(action) {
  if (!action) return null;
  return {
    ...action,
    type: "border-btn",
    variant: BROCHURE_DOWNLOAD_BUTTON_VARIANT,
  };
}

export function mapProductAction(raw) {
  const a = flattenStrapiComponent(raw) || raw;
  if (!a || typeof a !== "object") return null;
  const text =
    typeof a.text === "string"
      ? a.text.trim()
      : typeof a.Text === "string"
        ? a.Text.trim()
        : "";
  if (!text) return null;
  const linkRaw =
    typeof a.link === "string"
      ? a.link.trim()
      : typeof a.Link === "string"
        ? a.Link.trim()
        : "";
  const variantRaw = typeof a.variant === "string" ? a.variant.trim() : "";
  const typeRaw = typeof a.type === "string" ? a.type.trim() : "";
  /** @type {Record<string, unknown>} */
  const item = {
    type: typeRaw || "border-btn",
    text,
    link: linkRaw,
    variant: variantRaw || "orange-border arrow-btn-blk",
    openInNewTab: Boolean(a.openInNewTab ?? a.OpenInNewTab),
  };
  const df =
    typeof a.downloadFilename === "string" && a.downloadFilename.trim()
      ? a.downloadFilename.trim()
      : "";
  if (df) item.download = df;
  return item;
}

export function normalizeHero(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const title = typeof m.title === "string" ? m.title.trim() : "";
  const bannerLead =
    typeof m.bannerLead === "string" ? m.bannerLead.trim() : "";
  const actionsRaw =
    m.actions == null ? [] : Array.isArray(m.actions) ? m.actions : [m.actions];
  const actions = actionsRaw.map(mapProductAction).filter(Boolean);
  const src = pickUrl(m.heroImage, m.heroImageUrl);
  const width = 1600;
  const height = 700;
  const imageAlt = mergeAlt(m.imageAlt, m.heroImage);
  const headingId =
    typeof m.headingId === "string" && m.headingId.trim()
      ? m.headingId.trim()
      : "product-hero-heading";
  const titleTagRaw = m.titleTag || "h1";
  const titleTag = ["h1", "h2", "div"].includes(titleTagRaw)
    ? titleTagRaw
    : "h1";

  if (!title && !bannerLead && !src && actions.length === 0) return null;

  return {
    title,
    bannerLead,
    image: { src, width, height, alt: imageAlt },
    actions,
    headingId,
    titleTag,
  };
}

/**
 * Staging compatibility:
 * Some PDB tab intro entries arrive as `product.pdb-intro-section` /
 * `product.pdb-variant-intro` with `heading/description/imageLeft`,
 * but should still render as the mini-sub-banner block.
 */
function normalizePdbIntroAsMiniHero(raw) {
  const m = flattenStrapiComponent(raw) || raw;
  if (!m) return null;

  const titleRaw =
    typeof m.title === "string" && m.title.trim()
      ? m.title
      : typeof m.heading === "string"
        ? m.heading
        : "";
  const bannerLeadRaw =
    typeof m.bannerLead === "string" && m.bannerLead.trim()
      ? m.bannerLead
      : typeof m.description === "string"
        ? m.description
        : "";

  const title = titleRaw.trim();
  const bannerLead = bannerLeadRaw.trim();
  const src = pickUrl(m.heroImage, m.heroImageUrl, m.imageLeft, m.imageRight);
  const imageAlt = mergeAlt(m.imageAlt, m.heroImage, m.imageLeft, m.imageRight);

  const actionsRaw =
    m.actions == null ? [] : Array.isArray(m.actions) ? m.actions : [m.actions];
  const actions = actionsRaw.map(mapProductAction).filter(Boolean);

  if (!title && !bannerLead && !src && actions.length === 0) return null;

  return {
    title,
    bannerLead,
    image: { src, width: 1600, height: 700, alt: imageAlt },
    actions,
    headingId:
      typeof m.headingId === "string" && m.headingId.trim()
        ? m.headingId.trim()
        : "product-hero-heading",
    titleTag:
      ["h1", "h2", "div"].includes(m.titleTag) ? m.titleTag : "h1",
  };
}

export function normalizeIconFeatures(list) {
  if (!Array.isArray(list) || list.length === 0) return null;
  const items = list
    .map((row) => {
      const r = flattenStrapiComponent(row) || row;
      const title = typeof r.title === "string" ? r.title.trim() : "";
      const icon = pickUrl(r.icon, r.iconUrl);
      if (!title || !icon) return null;
      const iconAlt = mergeAlt(r.iconAlt, r.icon);
      return { title, icon, iconAlt };
    })
    .filter(Boolean);
  return items.length ? items : null;
}

/**
 * @param {Record<string, unknown> | null | undefined} block
 * @returns {{ items: Array<{ title: string, icon: string, iconAlt: string }>, variant: 'dark' | 'light' } | null}
 */
export function normalizeIconFeatureBlock(block) {
  const items = normalizeIconFeatures(block?.icons);
  if (!items) return null;
  const raw =
    typeof block?.variant === "string" ? block.variant.trim().toLowerCase() : "dark";
  const variant = raw === "light" ? "light" : "dark";
  return { items, variant };
}

/**
 * Accept legacy block data (items array) or normalized { items, variant }.
 *
 * @param {unknown} data
 */
export function resolveIconFeatureBlockData(data) {
  if (!data) return null;
  if (Array.isArray(data)) {
    return data.length ? { items: data, variant: "dark" } : null;
  }
  if (typeof data === "object" && Array.isArray(data.items) && data.items.length > 0) {
    const variant = data.variant === "light" ? "light" : "dark";
    return { items: data.items, variant };
  }
  return null;
}

export function normalizeSplitReveal(raw) {
  const m = flattenStrapiComponent(raw) || raw;
  if (!m) return null;
  const headlineTextRaw =
    typeof m.headlineText === "string" ? m.headlineText.trim() : "";
  const headlineText =
    headlineTextRaw ||
    mergeLegacySplitToMarker(
      typeof m.splitBefore === "string" ? m.splitBefore : "",
      typeof m.splitHighlight === "string" ? m.splitHighlight.trim() : "",
      typeof m.splitAfter === "string" ? m.splitAfter : "",
    ).trim();
  if (!headlineText.trim()) return null;
  const rawVariant =
    typeof m.variant === "string" ? m.variant.trim().toLowerCase() : null;
  const variant =
    rawVariant === "light" || rawVariant === "dark" ? rawVariant : undefined;
  return {
    showHeading: typeof m.showHeading === "boolean" ? m.showHeading : false,
    asTag: ["div", "h1", "h2", "p"].includes(m.asTag) ? m.asTag : "div",
    headlineText,
    ...(variant ? { variant } : {}),
  };
}

/**
 * @param {unknown} data
 * @returns {({ showHeading: boolean, asTag: string, headlineText: string, variant?: 'dark' | 'light' }) | null}
 */
export function resolveSplitRevealBlockData(data) {
  if (!data || typeof data !== "object") return null;
  const record = /** @type {Record<string, unknown>} */ (data);
  const headlineText =
    typeof record.headlineText === "string" ? record.headlineText.trim() : "";
  if (!headlineText) return null;
  const rawVariant =
    typeof record.variant === "string" ? record.variant.trim().toLowerCase() : null;
  const variant =
    rawVariant === "light" || rawVariant === "dark" ? rawVariant : undefined;
  return {
    showHeading:
      typeof record.showHeading === "boolean" ? record.showHeading : false,
    asTag: ["div", "h1", "h2", "p"].includes(record.asTag)
      ? record.asTag
      : "div",
    headlineText,
    ...(variant ? { variant } : {}),
  };
}

/**
 * Shared payload for `product.showcase-section` and each `product.multi-360-tab`.
 * @param {Record<string, unknown> | null} m
 */
export function normalizeShowcaseContent(m) {
  if (!m || typeof m !== "object") return null;

  const watermarkText =
    typeof m.watermarkText === "string" ? m.watermarkText.trim() : "";
  const staticImage = pickUrl(m.staticImage, m.staticImageUrl);
  const imageAlt = mergeAlt(m.staticImageAlt, m.staticImage);

  const v = flattenStrapiComponent(m.view360) || m.view360 || {};
  let imageListX = pickMediaList(v.section);
  if (!imageListX.length && Array.isArray(v.imageListX)) {
    imageListX = v.imageListX.filter(
      (url) => typeof url === "string" && url.trim(),
    );
  }

  const enable360 =
    imageListX.length > 0 &&
    (m.enable360 === undefined ? true : Boolean(m.enable360));

  /** @type {Record<string, unknown> | null} */
  let view360 = null;
  if (enable360) {
    view360 = { imageListX, amountX: imageListX.length };
  }

  if (!watermarkText && !staticImage && !view360) return null;

  return {
    watermarkText,
    enable360,
    staticImage,
    imageAlt,
    view360,
  };
}

export function normalizeShowcase(raw) {
  const m = flattenStrapiComponent(raw);
  const content = normalizeShowcaseContent(m);
  if (!content) return null;
  return { ...content, variant: parseShowcaseVariant(m?.variant) };
}

export function parseShowcaseVariant(raw) {
  const v = typeof raw === "string" ? raw.trim().toLowerCase() : "dark";
  return v === "light" ? "light" : "dark";
}

/**
 * @param {Record<string, unknown>} m
 */
function isNormalizedShowcasePayload(m) {
  return (
    m.variant === "dark" ||
    m.variant === "light" ||
    typeof m.staticImage === "string" ||
    (m.view360 &&
      typeof m.view360 === "object" &&
      Array.isArray(m.view360.imageListX))
  );
}

/**
 * @param {Record<string, unknown>} m
 * @returns {ReturnType<typeof normalizeShowcaseContent>}
 */
function showcasePayloadFromNormalized(m) {
  const watermarkText =
    typeof m.watermarkText === "string" ? m.watermarkText.trim() : "";
  const staticImage =
    typeof m.staticImage === "string" ? m.staticImage.trim() : "";
  const imageAlt = typeof m.imageAlt === "string" ? m.imageAlt.trim() : "";
  const v = m.view360 && typeof m.view360 === "object" ? m.view360 : null;
  const imageListX =
    v && Array.isArray(v.imageListX)
      ? v.imageListX.filter((url) => typeof url === "string" && url.trim())
      : [];
  const enable360 = imageListX.length > 0 && Boolean(m.enable360);

  if (!watermarkText && !staticImage && !enable360) return null;

  return {
    watermarkText,
    enable360,
    staticImage,
    imageAlt,
    view360: enable360 ? { imageListX, amountX: imageListX.length } : null,
  };
}

/**
 * @param {unknown} data
 * @returns {{ content: ReturnType<typeof normalizeShowcaseContent>, variant: 'dark' | 'light' } | null}
 */
export function resolveShowcaseBlockData(data) {
  if (!data || typeof data !== "object") return null;
  const record = /** @type {Record<string, unknown>} */ (data);
  const variant = parseShowcaseVariant(record.variant);

  const content = isNormalizedShowcasePayload(record)
    ? showcasePayloadFromNormalized(record)
    : normalizeShowcaseContent(record);

  if (!content) return null;
  return { content, variant };
}

/**
 * @param {unknown} data
 * @returns {{ tabs: ReturnType<typeof normalizeMulti360Tab>[], variant: 'dark' | 'light' } | null}
 */
export function resolveMulti360BlockData(data) {
  if (!data || typeof data !== "object") return null;
  const record = /** @type {Record<string, unknown>} */ (data);
  const variant = parseShowcaseVariant(record.variant);
  const tabsRaw = Array.isArray(record.tabs) ? record.tabs : [];
  const tabs = tabsRaw
    .map((tab) => {
      const t = tab && typeof tab === "object" ? /** @type {Record<string, unknown>} */ (tab) : null;
      if (t?.label && t?.showcase) return t;
      return normalizeMulti360Tab(tab);
    })
    .filter(Boolean);
  if (!tabs.length) return null;
  return { tabs, variant };
}

export function normalizeMulti360Tab(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const label = typeof m.label === "string" ? m.label.trim() : "";
  if (!label) return null;

  const splitRevealText =
    typeof m.splitRevealText === "string" ? m.splitRevealText.trim() : "";

  const showcase = normalizeShowcaseContent(m);
  if (!showcase) return null;

  const id = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return {
    id: id || "tab",
    label,
    splitRevealText,
    showcase,
  };
}

export function normalizeMulti360Section(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const tabsRaw = Array.isArray(m.tabs) ? m.tabs : [];
  const tabs = tabsRaw.map(normalizeMulti360Tab).filter(Boolean);

  if (!tabs.length) return null;

  return { tabs, variant: parseShowcaseVariant(m?.variant) };
}

export function normalizeFeatureSplitRows(list) {
  if (!Array.isArray(list) || !list.length) return null;
  const rows = list
    .map((row, index) => {
      const r = flattenStrapiComponent(row) || row;
      const heading = typeof r.heading === "string" ? r.heading.trim() : "";
      const body = typeof r.body === "string" ? r.body.trim() : "";
      const src = pickUrl(r.image, r.imageUrl);
      const imageAlt = mergeAlt(r.imageAlt, r.image);
      const id = `row-${index}`;
      if (!heading && !body && !src) return null;
      return {
        id,
        heading,
        body,
        reverse: typeof r.reverse === "boolean" ? r.reverse : undefined,
        image: { src, alt: imageAlt },
      };
    })
    .filter(Boolean);
  return rows.length ? rows : null;
}

function normalizeImageSrc(media, urlField) {
  const url = pickUrl(media, urlField);
  return typeof url === "string" ? url.trim() : "";
}

export function normalizeUseCaseCard(raw) {
  const c = flattenStrapiComponent(raw) || raw;
  if (!c) return null;
  const title = typeof c.title === "string" ? c.title.trim() : "";
  const desc = typeof c.desc === "string" ? c.desc.trim() : "";
  const image = normalizeImageSrc(c.image, c.imageUrl);
  if (!title && !desc && !image) return null;
  const imageAlt = mergeAlt(c.imageAlt, c.image);
  return { title, desc, image, imageAlt };
}

export function normalizeUseCases(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const introHeading =
    typeof m.introHeading === "string" ? m.introHeading.trim() : "";
  const introDesc = typeof m.introDesc === "string" ? m.introDesc.trim() : "";
  const featured = normalizeUseCaseCard(m.featured);
  const featuredEnd = normalizeUseCaseCard(m.featuredEnd);
  const casesRaw = Array.isArray(m.cases) ? m.cases : [];
  const cases = casesRaw.map(normalizeUseCaseCard).filter(Boolean);
  const hasContent =
    Boolean(featured) ||
    Boolean(featuredEnd) ||
    cases.length > 0 ||
    Boolean(introHeading) ||
    Boolean(introDesc);
  if (!hasContent) return null;
  return {
    introHeading,
    introDesc,
    ...(featured ? { featured } : {}),
    ...(featuredEnd ? { featuredEnd } : {}),
    cases,
  };
}

function normalizeSpecGroups(groupsRaw) {
  const list = Array.isArray(groupsRaw) ? groupsRaw : [];
  return list
    .map((g) => {
      const gr = flattenStrapiComponent(g) || g;
      const showHeading = Boolean(gr.showHeading);
      const headingRaw =
        typeof gr.heading === "string"
          ? gr.heading.trim()
          : typeof gr.sectionHeading === "string"
            ? gr.sectionHeading.trim()
            : "";
      const title =
        typeof gr.groupTitle === "string" ? gr.groupTitle.trim() : "";
      const rowsRaw = Array.isArray(gr.rows) ? gr.rows : [];
      const rows = rowsRaw
        .map((row) => {
          const rr = flattenStrapiComponent(row) || row;
          const label = typeof rr.label === "string" ? rr.label.trim() : "";
          const valueText =
            typeof rr.valueText === "string" ? rr.valueText.trim() : "";
          if (!label && !valueText) return null;
          return [label, valueText];
        })
        .filter(Boolean);
      if (rows.length === 0) return null;
      if (showHeading) {
        if (!headingRaw) return null;
        return {
          showHeading: true,
          sectionHeading: headingRaw,
          title: "",
          showGroupTitle: false,
          rows,
        };
      }
      return {
        showHeading: false,
        sectionHeading: "",
        title,
        showGroupTitle: Boolean(title),
        rows,
      };
    })
    .filter(Boolean);
}

export function normalizeSpecifications(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const introHeading =
    typeof m.introHeading === "string" ? m.introHeading.trim() : "";
  const introDesc = typeof m.introDesc === "string" ? m.introDesc.trim() : "";
  const groups = normalizeSpecGroups(m.groups);
  if (groups.length === 0) return null;
  return { introHeading, introDesc, groups };
}

function normalizeSpecTab(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const label = typeof m.label === "string" ? m.label.trim() : "";
  if (!label) return null;
  const description =
    typeof m.description === "string" ? m.description.trim() : "";
  const image = pickUrl(m.tabImage, m.tabImageUrl);
  const imageAlt = mergeAlt(m.tabImageAlt, m.tabImage);
  const groups = normalizeSpecGroups(m.groups);
  /** @type {Record<string, unknown>} */
  const tab = { label, groups };
  if (description) tab.description = description;
  if (image) {
    tab.image = image;
    if (imageAlt) tab.imageAlt = imageAlt;
  }
  const brochure = normalizeBrochureCta(m.brochure);
  if (brochure) tab.brochure = brochure;
  return tab;
}

export function normalizeSpecificationsWithDownload(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const heading = typeof m.heading === "string" ? m.heading.trim() : "";
  const headingDesc =
    typeof m.headingDesc === "string" ? m.headingDesc.trim() : "";
  const tabsRaw = Array.isArray(m.tabs) ? m.tabs : [];
  const tabs = tabsRaw.map(normalizeSpecTab).filter(Boolean);
  if (tabs.length === 0) {
    const legacyGroups = normalizeSpecGroups(m.groups);
    if (legacyGroups.length === 0) return null;
    tabs.push({
      label: "Specifications",
      groups: legacyGroups,
      brochure: normalizeBrochureCta(m.brochure) || undefined,
    });
  }
  /** @type {Record<string, unknown>} */
  const specifications = {
    tabOption: true,
    tabs,
    sectionIntroHeading: heading,
    sectionIntroDesc: headingDesc,
  };
  if (heading || headingDesc) {
    specifications.headingBlock = {
      heading,
      desc: headingDesc,
      align: "center",
      showActions: false,
      actions: [],
    };
  }
  return specifications;
}

export function normalizeBrochureCta(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const title = typeof m.title === "string" ? m.title.trim() : "";
  const brochurePdfUrl =
    typeof m.brochurePdfUrl === "string" ? m.brochurePdfUrl.trim() : "";
  const brochureSrc = pickUrl(m.brochureImage, m.brochureImageUrl);
  const buttonsRaw = Array.isArray(m.buttons) ? m.buttons : [];
  const actions = buttonsRaw
    .map(mapProductAction)
    .filter(Boolean)
    .map(withBrochureDownloadVariant);
  if (!title && !brochurePdfUrl && !brochureSrc && actions.length === 0)
    return null;
  const brochureAltRaw = mergeAlt(m.brochureAlt, m.brochureImage);
  const brochureAlt = brochureAltRaw || "";
  /** @type {Record<string, unknown>} */
  const out = {
    headingId:
      typeof m.headingId === "string" && m.headingId.trim()
        ? m.headingId.trim()
        : "product-brochure-heading",
    title,
    brochureSrc,
    brochureAlt,
  };
  if (actions.length) {
    out.actions = actions;
    return out;
  }
  out.brochurePdfHref = brochurePdfUrl || "";
  out.brochureDownloadFilename =
    typeof m.brochureDownloadFilename === "string" &&
    m.brochureDownloadFilename.trim()
      ? m.brochureDownloadFilename.trim()
      : "brochure.pdf";
  out.downloadButtonText =
    typeof m.downloadButtonText === "string" && m.downloadButtonText.trim()
      ? m.downloadButtonText.trim()
      : "Download Brochure";
  return out;
}

export function normalizeCtaBanner(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const titleLine1 =
    typeof m.titleLine1 === "string" ? m.titleLine1.trim() : "";
  const titleLine2 =
    typeof m.titleLine2 === "string" ? m.titleLine2.trim() : "";
  const description =
    typeof m.description === "string" ? m.description.trim() : "";
  const btn = mapProductAction(m.button);
  if (!titleLine1 && !titleLine2 && !description && !btn) return null;
  return { titleLine1, titleLine2, description, button: btn };
}

export function normalizeLogoSlider(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const logosRaw = Array.isArray(m.logos) ? m.logos : [];
  const logos = logosRaw
    .map((row) => {
      const r = flattenStrapiComponent(row) || row;
      const src = pickUrl(r.image, r.imageUrl);
      const altRaw = mergeAlt(r.alt, r.image);
      if (!src) return null;
      return { src, alt: altRaw || "" };
    })
    .filter(Boolean);
  if (logos.length === 0) return null;
  return { logos };
}

function normalizeAdditionalSeo(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const customMetaTags =
    typeof m.customMetaTags === "string" ? m.customMetaTags.trim() : "";
  const jsonLDRaw = typeof m.jsonLD === "string" ? m.jsonLD.trim() : "";
  const jsonLD = jsonLDRaw
    ? jsonLDRaw
        .replace(/\\\\/g, "\\")
        .replace(/\\n/g, "\n")
        .replace(/\\"/g, '"')
        .replace(/\\'/g, "'")
    : "";
  const headMarkup =
    typeof m.headMarkup === "string" ? m.headMarkup.trim() : "";
  if (!customMetaTags && !jsonLD && !headMarkup) return null;
  return { customMetaTags, jsonLD, headMarkup };
}

export function normalizeComponentPageIntro(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const subHead = typeof m.subHead === "string" ? m.subHead.trim() : "";
  const heading = typeof m.heading === "string" ? m.heading.trim() : "";
  const desc = typeof m.description === "string" ? m.description.trim() : "";
  const actionsRaw =
    m.actions == null ? [] : Array.isArray(m.actions) ? m.actions : [m.actions];
  const actions = actionsRaw.map(mapProductAction).filter(Boolean);
  const leftSrc = pickUrl(m.imageLeft, undefined);
  const rightSrc = pickUrl(m.imageRight, undefined);
  const leftAlt = mergeAlt(m.imageLeftAlt, m.imageLeft);
  const rightAlt = mergeAlt(m.imageRightAlt, m.imageRight);
  /** @type {{ src: string, alt: string, width: number, height: number }[]} */
  const mediaCards = [];
  if (leftSrc) {
    mediaCards.push({
      src: leftSrc,
      alt: leftAlt || "",
      width: 517,
      height: 382,
    });
  }
  if (rightSrc) {
    mediaCards.push({
      src: rightSrc,
      alt: rightAlt || "",
      width: 517,
      height: 382,
    });
  }
  if (!subHead && !heading && !desc && mediaCards.length === 0 && !actions.length) {
    return null;
  }
  /** @type {Record<string, unknown>} */
  const headingItem = { subHead, heading, desc };
  if (actions.length) headingItem.actions = actions;
  return {
    parallax: true,
    headingItems: [headingItem],
    mediaItems: mediaCards,
    showButtons: actions.length > 0,
  };
}

/**
 * @param {Record<string, unknown>} block Raw Strapi dynamic-zone entry
 * @returns {{ type: string, data: unknown } | null}
 */
export function normalizeSingleBlock(block) {
  const type = block?.__component;
  if (!type || typeof type !== "string") return null;

  switch (type) {
    case "product.mini-hero":
      return { type, data: normalizeHero(block) };
    case "product.intro-section":
    case "component-page.intro-section":
      return { type, data: normalizeComponentPageIntro(block) };
    case "product.pdb-intro-section":
    case "product.pdb-variant-intro": {
      const heroLike = normalizePdbIntroAsMiniHero(block);
      if (heroLike) {
        return { type: "product.mini-hero", data: heroLike };
      }
      return { type: "product.intro-section", data: normalizeComponentPageIntro(block) };
    }
    case "product.icon-feature-item":
    case "component-page.icon-feature-item":
      return { type: "product.icon-feature-item", data: normalizeIconFeatureBlock(block) };
    case "product.split-reveal-block":
      return { type, data: normalizeSplitReveal(block) };
    case "product.showcase-section":
      return { type, data: normalizeShowcase(block) };
    case "product.multi-360-section":
      return { type, data: normalizeMulti360Section(block) };
    case "product.feature-split-row":
      return { type, data: normalizeFeatureSplitRows(block?.featureItems) };
    case "product.use-cases-section":
      return { type, data: normalizeUseCases(block) };
    case "product.specifications-section":
      return { type, data: normalizeSpecifications(block) };
    case "product.specifications-with-download-section":
      return { type, data: normalizeSpecificationsWithDownload(block) };
    case "product.brochure-cta":
      return { type, data: normalizeBrochureCta(block) };
    case "product.cta-banner-block":
    case "product.cta-banner":
      return { type, data: normalizeCtaBanner(block) };
    case "product.logo-slider-section":
    case "product.logo-slider":
      return { type, data: normalizeLogoSlider(block) };
    case "product.pdb-section": {
      const { normalizePdbSection } = require("./normalizePdb");
      return { type, data: normalizePdbSection(block) };
    }
    case "shared.content-html":
      return {
        type,
        data:
          typeof block.htmlData === "string" ? block.htmlData.trim() : "",
      };
    case "seo.additional-seo":
      return { type, data: normalizeAdditionalSeo(block) };
    case "style.custom-css":
      return {
        type,
        data:
          typeof block.customCSS === "string" ? block.customCSS.trim() : "",
      };
    default:
      return null;
  }
}

/**
 * @param {unknown[]} blocks
 * @returns {Array<{ type: string, data: unknown }>}
 */
export function normalizeBlocksList(blocks) {
  if (!Array.isArray(blocks)) return [];
  return blocks.map(normalizeSingleBlock).filter((block) => block?.data);
}

/**
 * @param {Record<string, unknown>} doc
 * @param {string} [slugFromUrl]
 */
export function normalizeComponentPageDocument(doc, slugFromUrl = "") {
  if (!doc || typeof doc !== "object") {
    return {
      hero: null,
      pageIntro: null,
      iconFeatures: null,
      splitReveal: null,
      showcase: null,
      useCases: null,
      specifications: null,
      brochureCta: null,
      ctaBanner: null,
      logoSlider: null,
      blocks: [],
      metaKeywords: "",
      seo: null,
      title: "",
      slug: "",
      customComponents: "",
      additionalSeo: [],
      customCss: "",
    };
  }

  const title = typeof doc.title === "string" ? doc.title.trim() : "";
  const fromUrl = typeof slugFromUrl === "string" ? slugFromUrl.trim() : "";
  const slugFromDoc = typeof doc.slug === "string" ? doc.slug.trim() : "";
  const slug = fromUrl || slugFromDoc;
  const metaKeywords =
    typeof doc.metaKeywords === "string" ? doc.metaKeywords.trim() : "";
  const headFields = extractPageHeadFields(doc);

  const findBlock = (componentName) =>
    doc.Blocks?.find((block) => block?.__component === componentName);

  return {
    title,
    slug,
    metaKeywords,
    seo: doc.seo ?? null,
    ...headFields,
    hero: normalizeHero(findBlock("product.mini-hero")),
    pageIntro: normalizeComponentPageIntro(
      findBlock("product.intro-section"),
    ),
    iconFeatures: normalizeIconFeatures(
      findBlock("product.icon-feature-item")?.icons,
    ),
    splitReveal: normalizeSplitReveal(findBlock("product.split-reveal-block")),
    showcase: normalizeShowcase(findBlock("product.showcase-section")),
    useCases: normalizeUseCases(findBlock("product.use-cases-section")),
    specifications: normalizeSpecifications(
      findBlock("product.specifications-section"),
    ),
    brochureCta: normalizeBrochureCta(findBlock("product.brochure-cta")),
    ctaBanner: normalizeCtaBanner(findBlock("product.cta-banner-block")),
    logoSlider: normalizeLogoSlider(findBlock("product.logo-slider-section")),
    customComponents: (() => {
      const html = findBlock("shared.content-html")?.htmlData;
      return typeof html === "string" ? html.trim() : "";
    })(),
    blocks: normalizeBlocksList(doc.Blocks),
  };
}

/**
 * @param {Record<string, unknown>} doc - Flattened product document (unwrapStrapiDataDocument)
 * @returns {{
 *   hero: ReturnType<typeof normalizeHero>,
 *   iconFeatures: Array<{ title: string, icon: string, iconAlt: string }> | null,
 *   splitReveal: ReturnType<typeof normalizeSplitReveal>,
 *   showcase: ReturnType<typeof normalizeShowcase>,
 *   featureSplitRows: ReturnType<typeof normalizeFeatureSplitRows>,
 *   useCases: ReturnType<typeof normalizeUseCases>,
 *   specifications: ReturnType<typeof normalizeSpecifications>,
 *   brochureCta: ReturnType<typeof normalizeBrochureCta>,
 *   ctaBanner: ReturnType<typeof normalizeCtaBanner>,
 *   logoSlider: ReturnType<typeof normalizeLogoSlider>,
 *   metaKeywords: string,
 *   seo: unknown,
 *   title: string,
 *   slug: string,
 * }}
 */
/**
 * @param {Record<string, unknown>} doc
 * @param {string} [slugFromUrl] URL segment when Strapi omits `slug` on the flat document
 */
export function normalizeProductDocument(doc, slugFromUrl = "") {
  if (!doc || typeof doc !== "object") {
    return {
      hero: null,
      iconFeatures: null,
      splitReveal: null,
      showcase: null,
      featureSplitRows: null,
      useCases: null,
      specifications: null,
      brochureCta: null,
      ctaBanner: null,
      logoSlider: null,
      blocks: [],
      metaKeywords: "",
      seo: null,
      title: "",
      slug: "",
      additionalSeo: [],
      customCss: "",
      customComponents: "",
    };
  }

  const title = typeof doc.title === "string" ? doc.title.trim() : "";
  const fromUrl = typeof slugFromUrl === "string" ? slugFromUrl.trim() : "";
  const slugFromDoc = typeof doc.slug === "string" ? doc.slug.trim() : "";
  /** URL segment wins so /products/axl-300/ works when CMS slug is wrong (e.g. "products"). */
  const slug = fromUrl || slugFromDoc;
  const metaKeywords =
    typeof doc.metaKeywords === "string" ? doc.metaKeywords.trim() : "";

  const findBlock = (componentName) =>
    doc.Blocks?.find((block) => block?.__component === componentName);

  const headFields = extractPageHeadFields(doc);

  return {
    title,
    slug,
    metaKeywords,
    seo: doc.seo ?? null,
    hero: normalizeHero(findBlock("product.mini-hero")),
    iconFeatures: normalizeIconFeatures(
      findBlock("product.icon-feature-item")?.icons,
    ),
    splitReveal: normalizeSplitReveal(findBlock("product.split-reveal-block")),
    showcase: normalizeShowcase(findBlock("product.showcase-section")),
    featureSplitRows: normalizeFeatureSplitRows(
      findBlock("product.feature-split-row")?.featureItems,
    ),
    useCases: normalizeUseCases(findBlock("product.use-cases-section")),
    specifications: normalizeSpecifications(
      findBlock("product.specifications-section"),
    ),
    brochureCta: normalizeBrochureCta(findBlock("product.brochure-cta")),
    ctaBanner: normalizeCtaBanner(findBlock("product.cta-banner-block")),
    logoSlider: normalizeLogoSlider(findBlock("product.logo-slider-section")),
    additionalSeo: normalizeAdditionalSeo(findBlock("seo.additional-seo")),
    ...headFields,
    customComponents:
      typeof findBlock("shared.content-html")?.htmlData === "string"
        ? findBlock("shared.content-html").htmlData.trim()
        : "",
    blocks: normalizeBlocksList(doc.Blocks),
  };
}
