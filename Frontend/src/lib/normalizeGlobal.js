import { getStrapiBaseUrl } from "./strapi";
import { strapiRichTextToPlain } from "./richtext";
import { flattenStrapiComponent } from "./strapiDocument";
import { resolveMailchimpSubscribeUrl } from "./mailchimp";

export function resolveMediaUrl(media) {
  if (!media) return "";
  if (typeof media === "string") {
    const s = media.trim();
    if (!s) return "";
    if (s.startsWith("http://") || s.startsWith("https://")) return s;
    const base = getStrapiBaseUrl();
    return base && s.startsWith("/") ? `${base}${s}` : s;
  }
  const flat = typeof media === "object" ? flattenStrapiComponent(media) : null;
  const m = flat && typeof flat === "object" ? flat : media;
  const url =
    m?.url ||
    m?.formats?.large?.url ||
    m?.formats?.medium?.url ||
    m?.formats?.small?.url ||
    m?.data?.attributes?.url ||
    m?.data?.url ||
    "";
  if (!url || typeof url !== "string") return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  const base = getStrapiBaseUrl();
  return base ? `${base}${url}` : url;
}

/**
 * Strapi upload alternative text / caption (v4 + v5 shapes).
 * @param {unknown} media
 * @returns {string}
 */
export function resolveMediaAlt(media) {
  if (media == null) return "";
  const flat = typeof media === "object" ? flattenStrapiComponent(media) : null;
  const m = flat && typeof flat === "object" ? flat : media;
  if (!m || typeof m !== "object") return "";
  const candidates = [
    m.alternativeText,
    m.alternative_text,
    m.caption,
    typeof m.name === "string" ? m.name : "",
    m.data?.alternativeText,
    m.data?.attributes?.alternativeText,
    m.attributes?.alternativeText,
  ];
  for (const c of candidates) {
    if (typeof c === "string" && c.trim()) return c.trim();
  }
  return "";
}

/**
 * Global `defaultSeo` (shared.seo) → plain strings for Next metadata fallbacks.
 * @param {unknown} raw
 * @returns {{ title: string, description: string, image: string, imageAlt: string }}
 */
export function normalizeDefaultSeo(raw) {
  const merged = flattenStrapiComponent(raw);
  if (!merged) return { title: "", description: "", image: "", imageAlt: "" };
  const title =
    typeof merged.metaTitle === "string"
      ? merged.metaTitle.trim()
      : strapiRichTextToPlain(merged.metaTitle).trim();
  const description =
    typeof merged.metaDescription === "string"
      ? merged.metaDescription.trim()
      : strapiRichTextToPlain(merged.metaDescription).trim();
  const image = resolveMediaUrl(merged.metaImage) || "";
  const imageAlt =
    (typeof merged.metaImageAlt === "string" && merged.metaImageAlt.trim()) ||
    (typeof merged.MetaImageAlt === "string" && merged.MetaImageAlt.trim()) ||
    resolveMediaAlt(merged.metaImage) ||
    "";
  return { title, description, image, imageAlt };
}

function unwrapGlobalPayload(json) {
  const raw = json?.data ?? {};
  return raw.attributes ?? raw;
}

function mapStrapiButtonAction(btn) {
  const raw = flattenStrapiComponent(btn) || btn;
  if (!raw || typeof raw !== "object") return null;
  const text = typeof raw.text === "string" ? raw.text.trim() : "";
  if (!text) return null;
  const usesTypeField = Boolean(raw.IsType ?? raw.isType);
  const typeRaw = typeof raw.type === "string" ? raw.type.trim() : "";
  const type =
    usesTypeField && typeRaw && ["border-btn", "filled-btn", "link"].includes(typeRaw)
      ? typeRaw
      : "border-btn";
  const variantRaw = typeof raw.variant === "string" ? raw.variant.trim() : "";
  return {
    type,
    text,
    link: normalizeNavUrl(raw.link) || "#",
    variant:
      variantRaw ||
      (raw.variant === "secondary" ? "orange-border" : undefined),
    openInNewTab: Boolean(raw.openInNewTab ?? raw.OpenInNewTab),
  };
}

/**
 * Mega panel promo CTA: white filled button by default; respects “Use button type” when set.
 */
function mapPromoButtonAction(btn) {
  const raw = flattenStrapiComponent(btn) || btn;
  const mapped = mapStrapiButtonAction(btn);
  if (!mapped) return null;

  const usesTypeField = Boolean(raw?.IsType ?? raw?.isType);
  const typeRaw = typeof raw?.type === "string" ? raw.type.trim() : "";

  if (!usesTypeField) {
    return {
      type: "filled-btn",
      text: mapped.text,
      link: mapped.link,
      variant: mapped.variant || "white-filled",
      openInNewTab: mapped.openInNewTab,
    };
  }

  if (typeRaw === "border-btn") {
    return {
      type: "border-btn",
      text: mapped.text,
      link: mapped.link,
      variant: mapped.variant || "orange-border",
      openInNewTab: mapped.openInNewTab,
    };
  }

  if (typeRaw === "link") {
    return {
      type: "link",
      text: mapped.text,
      link: mapped.link,
      variant: mapped.variant,
      openInNewTab: mapped.openInNewTab,
    };
  }

  return {
    type: "filled-btn",
    text: mapped.text,
    link: mapped.link,
    variant: mapped.variant || "white-filled",
    openInNewTab: mapped.openInNewTab,
  };
}

/**
 * Map Strapi shared.button → ActionButtons action shape (header utility row).
 * Second button always uses orange-border (site convention; not a CMS field).
 */
function mapHeaderUtilityButton(btn, index) {
  const mapped = mapStrapiButtonAction(btn);
  if (!mapped) return null;
  if (index === 1) {
    return { ...mapped, variant: "orange-border" };
  }
  return mapped;
}

/**
 * Footer heading path: `shop` and `/shop` → `/shop`; full URLs unchanged.
 * @param {unknown} raw
 * @returns {string}
 */
export function normalizeFooterHeadingUrl(raw) {
  const s = typeof raw === "string" ? raw.trim() : "";
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  const segment = s.replace(/^\/+/, "").replace(/\/+$/, "");
  return segment ? `/${segment}` : "/";
}

/** Paths, full URLs, and hash links for header/footer nav items. */
export function normalizeNavUrl(raw) {
  const s = typeof raw === "string" ? raw.trim() : "";
  if (!s || s === "#") return s || "";
  if (s.startsWith("#")) return s;
  return normalizeFooterHeadingUrl(s);
}

function normalizeNavigationLink(row, i, j = 0) {
  const L = flattenStrapiComponent(row) || row;
  return {
    id: L?.id ?? L?.documentId ?? `nav-link-${i}-${j}`,
    label: typeof L?.label === "string" ? L.label.trim() : "",
    url: normalizeNavUrl(L?.url),
    openInNewTab: Boolean(L?.openInNewTab),
  };
}

function normalizeNavigationColumn(col, i) {
  const c = flattenStrapiComponent(col) || col;
  const rawLinks = Array.isArray(c?.links) ? c.links : [];
  return {
    id: c?.id ?? c?.documentId ?? `nav-col-${i}`,
    columnTitle: typeof c?.columnTitle === "string" ? c.columnTitle.trim() : "",
    isLink: Boolean(c?.isLink),
    columnTitleUrl: normalizeNavUrl(c?.columnTitleUrl),
    links: rawLinks.map((link, j) => normalizeNavigationLink(link, i, j)),
  };
}

function normalizeMegaProductTeaser(row, i) {
  const t = flattenStrapiComponent(row) || row;
  return {
    id: t?.id ?? t?.documentId ?? `teaser-${i}`,
    title: typeof t?.title === "string" ? t.title.trim() : "",
    subtitle: typeof t?.subtitle === "string" ? t.subtitle.trim() : "",
    link: normalizeNavUrl(t?.link) || "#",
    image: t?.image,
  };
}

function normalizeMegaPanel(panel) {
  const p = flattenStrapiComponent(panel) || panel;
  if (!p) return null;
  const left = Array.isArray(p.linkColumnsLeft) ? p.linkColumnsLeft : [];
  const right = Array.isArray(p.linkColumnsRight) ? p.linkColumnsRight : [];
  const teasers = Array.isArray(p.productTeasers) ? p.productTeasers : [];
  const promoRaw = flattenStrapiComponent(p.promoButton) || p.promoButton;
  return {
    productTeasers: teasers.map(normalizeMegaProductTeaser),
    linkColumnsLeft: left.map((col, idx) => normalizeNavigationColumn(col, idx)),
    linkColumnsRight: right.map((col, idx) =>
      normalizeNavigationColumn(col, idx + left.length),
    ),
    promoImage: p.promoImage,
    promoButton: promoRaw ? mapPromoButtonAction(promoRaw) : null,
  };
}

function normalizeMegaCaseStudy(row, i) {
  const c = flattenStrapiComponent(row) || row;
  const title = typeof c?.title === "string" ? c.title.trim() : "";
  if (!title) return null;
  return {
    id: c?.id ?? c?.documentId ?? `case-study-${i}`,
    title,
    link: normalizeNavUrl(c?.link) || "#",
    ctaLabel:
      typeof c?.ctaLabel === "string" && c.ctaLabel.trim()
        ? c.ctaLabel.trim()
        : "Read Blog",
    openInNewTab: Boolean(c?.openInNewTab),
    image: c?.image,
  };
}

function normalizeMegaPanelIndustries(panel) {
  const p = flattenStrapiComponent(panel) || panel;
  if (!p) return null;
  const columns = Array.isArray(p.industryColumns) ? p.industryColumns : [];
  const caseStudies = Array.isArray(p.caseStudies) ? p.caseStudies : [];
  const promoRaw = flattenStrapiComponent(p.promoButton) || p.promoButton;
  return {
    sectionTitle:
      typeof p.sectionTitle === "string" ? p.sectionTitle.trim() : "Industries",
    industryColumns: columns.map((col, idx) => normalizeNavigationColumn(col, idx)),
    caseStudiesTitle:
      typeof p.caseStudiesTitle === "string"
        ? p.caseStudiesTitle.trim()
        : "Case Studies",
    caseStudies: caseStudies.map(normalizeMegaCaseStudy).filter(Boolean),
    promoImage: p.promoImage,
    promoButton: promoRaw ? mapPromoButtonAction(promoRaw) : null,
  };
}

function normalizeHeaderMenuType(raw) {
  const t = String(raw || "simple_link").toLowerCase();
  if (t === "mega" || t === "mega_products") return "mega_products";
  if (t === "mega_industries") return "mega_industries";
  if (t === "dropdown") return "dropdown";
  return "simple_link";
}

function normalizeHeaderMenuItem(item, i) {
  const m = flattenStrapiComponent(item) || item;
  const children = Array.isArray(m?.children) ? m.children : [];
  const menuType = normalizeHeaderMenuType(m?.menuType);
  return {
    id: m?.id ?? m?.documentId ?? `menu-${i}`,
    label: typeof m?.label === "string" ? m.label.trim() : "",
    url: normalizeNavUrl(m?.url) || "#",
    openInNewTab: Boolean(m?.openInNewTab),
    menuType,
    menuKey: headerMenuKeyFromLabel(m?.label),
    children: children.map((child, j) => {
      const c = flattenStrapiComponent(child) || child;
      return {
        id: c?.id ?? c?.documentId ?? `menu-child-${i}-${j}`,
        label: typeof c?.label === "string" ? c.label.trim() : "",
        url: normalizeNavUrl(c?.url),
        openInNewTab: Boolean(c?.openInNewTab),
      };
    }),
    megaPanel:
      menuType === "mega_products" && m?.megaPanel
        ? normalizeMegaPanel(m.megaPanel)
        : null,
    megaPanelIndustries:
      menuType === "mega_industries" && m?.megaPanelIndustries
        ? normalizeMegaPanelIndustries(m.megaPanelIndustries)
        : null,
  };
}

function headerMenuKeyFromLabel(label) {
  const s = typeof label === "string" ? label.trim().toLowerCase() : "";
  if (!s) return "menu";
  if (s === "products") return "products";
  if (s === "industries") return "industries";
  if (s === "about") return "about";
  if (s === "resources") return "resources";
  return s.replace(/\s+/g, "-");
}

/**
 * @param {unknown} raw
 * @returns {number}
 */
function parseFooterColumnIndex(raw) {
  if (raw == null || raw === "") return null;
  const n = typeof raw === "number" ? raw : Number.parseInt(String(raw), 10);
  if (!Number.isFinite(n) || n < 1) return null;
  return Math.min(5, Math.max(1, Math.floor(n)));
}

function normalizeFooterColumns(columns) {
  const list = Array.isArray(columns) ? columns : [];
  return list.map((col, i) => {
    const c = flattenStrapiComponent(col) || col;
    const rawLinks = Array.isArray(c?.links) ? c.links : [];
    return {
      id: c?.id ?? c?.documentId ?? `col-${i}`,
      heading: c?.heading || "",
      isLink: Boolean(c?.isLink),
      headingUrl: normalizeFooterHeadingUrl(c?.headingUrl),
      columnIndex: parseFooterColumnIndex(c?.columnIndex),
      variant: c?.variant || "default",
      links: rawLinks.map((link, j) => {
        const L = flattenStrapiComponent(link) || link;
        return {
          id: L?.id ?? L?.documentId ?? `link-${i}-${j}`,
          label: L?.label || "",
          url: typeof L?.url === "string" ? L.url.trim() : "",
          openInNewTab: Boolean(L?.openInNewTab),
        };
      }),
    };
  });
}

function normalizeFooterAwardBadges(rawList) {
  const list = Array.isArray(rawList) ? rawList : [];
  const out = list.map((row, i) => {
    const b = flattenStrapiComponent(row) || row;
    const imageUrl = resolveMediaUrl(b?.image);
    if (!imageUrl) return null;
    return {
      id: b?.id ?? b?.documentId ?? `award-${i}`,
      imageUrl,
      altText: typeof b?.altText === "string" ? b.altText : "",
      titleText: typeof b?.titleText === "string" ? b.titleText : "",
    };
  }).filter(Boolean);
  return out;
}

/**
 * @param {unknown} raw
 */
function normalizeFooterMiddle(raw) {
  const fm = flattenStrapiComponent(raw);
  if (!fm) {
    return {
      gemIconUrl: "",
      gemIdLabel: "",
      gemSellerId: "",
      awardBadges: [],
      newsletterHeading: "",
      newsletterEmailPlaceholder: "",
      newsletterButtonLabel: "",
    };
  }
  const gemIconUrl = resolveMediaUrl(fm?.gemIcon) || "";
  return {
    gemIconUrl,
    gemIdLabel: typeof fm?.gemIdLabel === "string" ? fm.gemIdLabel.trim() : "",
    gemSellerId: typeof fm?.gemSellerId === "string" ? fm.gemSellerId.trim() : "",
    awardBadges: normalizeFooterAwardBadges(fm?.awardBadges),
    newsletterHeading:
      typeof fm?.newsletterHeading === "string" ? fm.newsletterHeading.trim() : "",
    newsletterEmailPlaceholder:
      typeof fm?.newsletterEmailPlaceholder === "string"
        ? fm.newsletterEmailPlaceholder.trim()
        : "",
    newsletterButtonLabel:
      typeof fm?.newsletterButtonLabel === "string" ? fm.newsletterButtonLabel.trim() : "",
  };
}

function normalizeFooterSocialLinks(rawList) {
  const list = Array.isArray(rawList) ? rawList : [];
  const out = list.map((row, i) => {
    const s = flattenStrapiComponent(row) || row;
    const iconUrl = resolveMediaUrl(s?.icon);
    if (!iconUrl) return null;
    return {
      id: s?.id ?? s?.documentId ?? `social-${i}`,
      url: typeof s?.url === "string" ? s.url.trim() : "",
      ariaLabel: typeof s?.ariaLabel === "string" ? s.ariaLabel.trim() : "",
      iconUrl,
    };
  }).filter(Boolean);
  return out;
}

function normalizeLegalLinks(rawList) {
  const list = Array.isArray(rawList) ? rawList : [];
  const out = list.map((row, i) => {
    const L = flattenStrapiComponent(row) || row;
    return {
      id: L?.id ?? L?.documentId ?? `legal-${i}`,
      label: L?.label || "",
      url: typeof L?.url === "string" ? L.url.trim() : "",
      openInNewTab: Boolean(L?.openInNewTab),
    };
  }).filter((x) => x.label);
  return out;
}

/**
 * @param {unknown} raw
 */
function normalizeFooterBottom(raw) {
  const fb = flattenStrapiComponent(raw);
  if (!fb) {
    return {
      logoHref: "",
      copyrightText: "",
      legalLinks: [],
      siteByLabel: "",
      siteByUrl: "",
      socialLinks: [],
    };
  }
  return {
    logoHref: typeof fb.logoHref === "string" ? fb.logoHref.trim() : "",
    copyrightText:
      typeof fb.copyrightText === "string" ? fb.copyrightText.trim() : "",
    legalLinks: normalizeLegalLinks(fb.legalLinks),
    siteByLabel: typeof fb.siteByLabel === "string" ? fb.siteByLabel.trim() : "",
    siteByUrl: typeof fb.siteByUrl === "string" ? fb.siteByUrl.trim() : "",
    socialLinks: normalizeFooterSocialLinks(fb.socialLinks),
  };
}

/**
 * Normalizes GET /api/global response for layout shell (header/footer).
 */
export function normalizeGlobal(json) {
  const g = unwrapGlobalPayload(json);
  const baseUrl = getStrapiBaseUrl();

  const headerMenuRaw = Array.isArray(g.headerMenu) ? g.headerMenu : [];
  const headerMenu = headerMenuRaw.map(normalizeHeaderMenuItem);
  const rawUtility = Array.isArray(g.headerUtilityButtons) ? g.headerUtilityButtons : [];

  const whatsappNumber =
    typeof g.whatsappNumber === "string" ? g.whatsappNumber.trim() : "";

  const mailchimpSubscribeUrl = resolveMailchimpSubscribeUrl(g.mailchimpSubscribeUrl);

  return {
    siteName: g.siteName || "",
    siteDescription: g.siteDescription || "",
    whatsappNumber,
    mailchimpSubscribeUrl,
    seoDefaults: normalizeDefaultSeo(g.defaultSeo),
    headerLogoUrl: resolveMediaUrl(g.headerLogo),
    footerLogoUrl: resolveMediaUrl(g.footerLogo),
    headerMenu,
    headerUtilityActions: rawUtility
      .map((b, i) => mapHeaderUtilityButton(b, i))
      .filter(Boolean),
    footerColumns: normalizeFooterColumns(g.footerColumns),
    footerMiddle: normalizeFooterMiddle(g.footerMiddle),
    footerBottom: normalizeFooterBottom(g.footerBottom),
    baseUrl,
  };
}
