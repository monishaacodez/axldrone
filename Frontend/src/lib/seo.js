import { getApiBaseUrl } from "./apiUrl";
import { mergeExtraSeoHeadIntoMetadata } from "./extraSeoHead";
import { resolveMediaUrl, resolveMediaAlt } from "./normalizeGlobal";
import { strapiRichTextToPlain } from "./richtext";
import { flattenStrapiComponent } from "./strapiDocument";
import { getSiteBaseUrl } from "./siteUrl";

/** @param {unknown} v */
function pickSeoText(v) {
  if (v == null) return "";
  if (typeof v === "string") return v.trim();
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (typeof v === "object") return strapiRichTextToPlain(v).trim();
  return "";
}

/**
 * @param {Record<string, unknown>} seo
 */
function pickSeoImageAlt(seo) {
  if (!seo || typeof seo !== "object") return "";
  const candidates = [seo.metaImageAlt, seo.MetaImageAlt, seo.meta_image_alt];
  for (const c of candidates) {
    const text = pickSeoText(c);
    if (text) return text;
  }
  return "";
}

/** @type {{ title: string, description: string, image: string, imageAlt: string }} */
export const EMPTY_SITE_SEO_DEFAULTS = {
  title: "",
  description: "",
  image: "",
  imageAlt: "",
};

/**
 * @param {unknown} raw - Strapi `shared.seo` field
 * @returns {{ metaTitle: string, metaDescription: string, metaImageUrl: string, metaImageAlt: string, canonicalURL: string, noIndex: boolean, noFollow: boolean } | null}
 */
export function normalizeStrapiSeo(raw) {
  const seo = flattenStrapiComponent(raw);
  if (!seo) return null;

  const metaTitle = pickSeoText(seo.metaTitle);
  const metaDescription = pickSeoText(seo.metaDescription);
  const canonicalURL = pickSeoText(
    seo.canonicalURL ??
      seo.canonicalUrl ??
      seo.canonical_url ??
      seo.slug,
  );
  const metaImageUrl = resolveMediaUrl(seo.metaImage) || "";
  const metaImageAltExplicit = pickSeoImageAlt(seo);
  const metaImageAlt = metaImageAltExplicit || resolveMediaAlt(seo.metaImage) || "";

  return {
    metaTitle,
    metaDescription,
    metaImageUrl,
    metaImageAlt,
    canonicalURL,
    noIndex: Boolean(seo.noIndex),
    noFollow: Boolean(seo.noFollow),
  };
}

/**
 * Strapi often returns upload paths relative to the API host — use full URL for OG/twitter.
 * @param {string} url
 * @returns {string}
 */
export function ensureAbsoluteImageUrl(url) {
  const u = (url || "").trim();
  if (!u) return "";
  if (u.startsWith("http://") || u.startsWith("https://")) return u;
  const base = getApiBaseUrl().replace(/\/$/, "");
  if (!base) return u;
  return u.startsWith("/") ? `${base}${u}` : `${base}/${u}`;
}

/**
 * Build Next.js `Metadata` from Strapi SEO + fallbacks + global defaults.
 * This function is intentionally head-only: do not render these values in JSX for SEO.
 *
 * @param {Object} input
 * @param {unknown} [input.strapiSeo] - Raw `seo` component from Strapi
 * @param {{ title?: string, description?: string, image?: string, canonical?: string }} [input.fallback] - Page fields when SEO empty
 * @param {{ title?: string, description?: string, image?: string, imageAlt?: string }} [input.siteDefaults] - Global `defaultSeo` (normalized strings/urls)
 * @param {{ absoluteTitle?: boolean }} [input.options] - Homepage: avoid `title.template` by using absolute title
 * @param {string} [input.keywords] - Comma-separated meta keywords (plain text, not rich text)
 * @param {string} [input.extraSeoHead] - Manual meta / link / JSON-LD markup from CMS textarea
 * @returns {import('next').Metadata}
 */
export function buildMetadataFromStrapi({
  strapiSeo,
  fallback = {},
  siteDefaults = {},
  options = {},
  keywords: keywordsRaw = "",
  extraSeoHead = "",
} = {}) {
  const seo = normalizeStrapiSeo(strapiSeo);
  const resolvedDefaults = { ...EMPTY_SITE_SEO_DEFAULTS, ...siteDefaults };

  const titleRaw = (seo?.metaTitle || fallback.title || resolvedDefaults.title || "").trim();
  const descRaw = (
    seo?.metaDescription ||
    fallback.description ||
    resolvedDefaults.description ||
    ""
  ).trim();
  const imgRaw = (seo?.metaImageUrl || fallback.image || resolvedDefaults.image || "").trim();
  const imageAbs = imgRaw ? ensureAbsoluteImageUrl(imgRaw) : "";
  const ogImageAlt = (
    seo?.metaImageAlt ||
    (typeof fallback.imageAlt === "string" ? fallback.imageAlt.trim() : "") ||
    resolvedDefaults.imageAlt ||
    ""
  ).trim();

  const canonicalFromSeo = (seo?.canonicalURL || "").trim();
  const canonicalFromFallback = (fallback.canonical || "").trim();
  const canonicalStr = options.preferFallbackCanonical
    ? canonicalFromFallback || canonicalFromSeo
    : canonicalFromSeo || canonicalFromFallback;

  const noIndex = seo ? seo.noIndex : false;
  const noFollow = seo ? seo.noFollow : false;

  /** @type {import('next').Metadata} */
  const meta = {};

  if (titleRaw) {
    meta.title = options.absoluteTitle ? { absolute: titleRaw } : titleRaw;
  }

  if (descRaw) {
    meta.description = descRaw;
  }

  if (titleRaw || descRaw || imageAbs) {
    const socialImage = imageAbs
      ? {
          url: imageAbs,
          ...(ogImageAlt ? { alt: ogImageAlt } : {}),
        }
      : null;

    meta.openGraph = {
      ...(titleRaw ? { title: titleRaw } : {}),
      ...(descRaw ? { description: descRaw } : {}),
      ...(socialImage ? { images: [socialImage] } : {}),
    };
    meta.twitter = {
      card: imageAbs ? "summary_large_image" : "summary",
      ...(titleRaw ? { title: titleRaw } : {}),
      ...(descRaw ? { description: descRaw } : {}),
      ...(socialImage ? { images: [socialImage] } : {}),
    };
  }

  meta.robots = {
    index: !noIndex,
    follow: !noFollow,
  };

  const kw = typeof keywordsRaw === "string" ? keywordsRaw.trim() : "";
  if (kw) {
    const parts = kw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length) meta.keywords = parts;
  }

  if (canonicalStr) {
    if (canonicalStr.startsWith("http://") || canonicalStr.startsWith("https://")) {
      meta.alternates = { canonical: canonicalStr };
    } else {
      const site = getSiteBaseUrl();
      if (site) {
        const path = canonicalStr.startsWith("/") ? canonicalStr : `/${canonicalStr}`;
        meta.alternates = { canonical: `${site.replace(/\/$/, "")}${path}` };
      } else {
        meta.alternates = {
          canonical: canonicalStr.startsWith("/") ? canonicalStr : `/${canonicalStr}`,
        };
      }
    }
  }

  return mergeExtraSeoHeadIntoMetadata(meta, extraSeoHead);
}
