import { resolveMediaAlt, resolveMediaUrl } from "./normalizeGlobal";
import {
  hasCaseStudyDetailContent,
  normalizeCaseStudyDetailItem,
} from "./normalizeCaseStudyDetail";

function pickText(obj, keys) {
  if (!obj || typeof obj !== "object") return "";
  for (const key of keys) {
    const v = obj?.[key];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

/** @param {Record<string, unknown>} doc */
export function resolveExternalLinkFromDetailDoc(doc) {
  const raw = pickText(doc, ["externalLink", "ExternalLink"]);
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw) || raw.startsWith("mailto:") || raw.startsWith("tel:")) {
    return raw;
  }
  return raw.startsWith("/") ? raw : `/${raw}`;
}

/** @param {Record<string, unknown>} doc */
export function resolveOpenInNewTabFromDetailDoc(doc) {
  if (doc?.openInNewTab === false) return false;
  return true;
}

export function slugifyCategory(value) {
  if (typeof value !== "string") return "";
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatListingDate(raw) {
  if (!raw) return "";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) {
    return typeof raw === "string" ? raw.trim() : "";
  }
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * @param {Record<string, unknown>} doc
 */
export function resolveCategoryFromDetailDoc(doc) {
  const tagLabel = pickText(doc, [
    "catogery",
    "category",
    "Category",
    "itemTags",
    "tags",
  ]);
  const category = tagLabel ? slugifyCategory(tagLabel) : "all";
  return { tagLabel, category };
}

/**
 * @param {Record<string, unknown>} doc
 * @param {string[]} gridImageKeys
 */
export function resolveGridImageFromDetailDoc(doc, gridImageKeys = []) {
  for (const key of gridImageKeys) {
    const url = resolveMediaUrl(doc?.[key]);
    if (url) return url;
  }
  return resolveMediaUrl(doc?.bannerImage || doc?.BannerImage) || "";
}

/**
 * @param {Record<string, unknown>} doc
 * @param {{
 *   detailBasePath: string,
 *   defaultButtonText: string,
 *   gridImageKeys?: string[],
 * }} options
 */
export function detailDocToListingPost(doc, options) {
  if (!doc || typeof doc !== "object") return null;

  const post = normalizeCaseStudyDetailItem(doc, {});
  if (!post?.slug) return null;

  const hasDetail = hasCaseStudyDetailContent(post);
  const gridImageKeys = options.gridImageKeys ?? [
    "newsGridImage",
    "blogGridImage",
    "caseGridImage",
    "gridImage",
  ];
  const gridImage = resolveGridImageFromDetailDoc(doc, gridImageKeys);
  const bannerImage =
    resolveMediaUrl(doc.bannerImage || doc.BannerImage) || post.bannerImage || "";
  const image = gridImage || bannerImage || post.image || "";
  const imageAlt =
    pickText(doc, ["bannerImageAlt", "BannerImageAlt"]) ||
    resolveMediaAlt(
      doc.newsGridImage || doc.blogGridImage || doc.caseGridImage || doc.bannerImage,
    ) ||
    "";

  const title =
    pickText(doc, ["bannerTitle", "BannerTitle"]) || post.bannerTitle || post.title || "";
  const excerpt =
    pickText(doc, ["bannerDescription", "BannerDescription"]) ||
    post.bannerLead ||
    post.excerpt ||
    "";

  const { tagLabel, category } = resolveCategoryFromDetailDoc(doc);
  const date = formatListingDate(doc.publishedAt || doc.createdAt);

  const slug = String(post.slug);
  const buttonText =
    pickText(doc, ["buttonText", "ButtonText"]) || options.defaultButtonText;
  const bannerLabel =
    pickText(doc, ["bannerLabel", "BannerLabel"]) || post.bannerLabel || "";
  const detailLink = `${options.detailBasePath.replace(/\/$/, "")}/${slug}`;
  const externalLink = resolveExternalLinkFromDetailDoc(doc);
  const link = externalLink || detailLink;
  const openInNewTab = externalLink
    ? resolveOpenInNewTabFromDetailDoc(doc)
    : false;

  const hasCard = Boolean(title || excerpt || image);
  if (!hasDetail && !hasCard) return null;

  return {
    ...post,
    slug,
    title,
    excerpt,
    image,
    imageAlt,
    date,
    category,
    tagLabel,
    bannerLabel,
    link,
    detailLink,
    externalLink,
    openInNewTab,
    buttonText,
  };
}

/**
 * @param {Record<string, unknown>[]} posts
 */
export function buildCategoriesFromListingPosts(posts) {
  const categoriesMap = new Map();
  categoriesMap.set("all", { value: "all", label: "All" });

  for (const post of posts) {
    const tagLabel =
      typeof post?.tagLabel === "string" ? post.tagLabel.trim() : "";
    if (!tagLabel) continue;
    const category =
      typeof post?.category === "string" && post.category && post.category !== "all"
        ? post.category
        : slugifyCategory(tagLabel);
    if (category && !categoriesMap.has(category)) {
      categoriesMap.set(category, { value: category, label: tagLabel });
    }
  }

  return Array.from(categoriesMap.values());
}
