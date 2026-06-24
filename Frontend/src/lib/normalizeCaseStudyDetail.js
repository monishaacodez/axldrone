import { extractPageHeadFields } from "./pageHeadFields";
import { resolveMediaAlt, resolveMediaUrl } from "./normalizeGlobal";
import { flattenStrapiComponent } from "./strapiDocument";
import {
  formatListingDate,
  resolveCategoryFromDetailDoc,
  resolveExternalLinkFromDetailDoc,
  resolveGridImageFromDetailDoc,
  resolveOpenInNewTabFromDetailDoc,
} from "./detailDocToListingPost";

function pickText(obj, keys) {
  if (!obj || typeof obj !== "object") return "";
  for (const key of keys) {
    const v = obj?.[key];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

function slugify(value) {
  if (typeof value !== "string") return "";
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function slugFromLink(link) {
  if (typeof link !== "string") return "";
  const trimmed = link.trim();
  if (!trimmed) return "";
  const parts = trimmed.split("/").filter(Boolean);
  return parts[parts.length - 1] || "";
}

/** @param {string} buttonLink */
export function resolveCaseStudyItemSlug(buttonLink, title, fallbackId) {
  const linkRaw =
    typeof buttonLink === "string" ? buttonLink.trim() : "";
  if (linkRaw) {
    if (/^https?:\/\//i.test(linkRaw)) {
      const fromUrl = slugFromLink(linkRaw);
      if (fromUrl) return fromUrl;
    }
    if (linkRaw.startsWith("/")) {
      const fromPath = slugFromLink(linkRaw);
      if (fromPath) return fromPath;
    }
    if (!linkRaw.includes("/")) {
      return slugify(linkRaw) || linkRaw;
    }
    const fromPath = slugFromLink(linkRaw);
    if (fromPath) return fromPath;
  }
  const fromTitle = slugify(title);
  if (fromTitle) return fromTitle;
  if (fallbackId != null) return String(fallbackId);
  return "";
}

function resolveFirstMedia(raw) {
  if (!raw) return null;
  if (Array.isArray(raw)) return raw[0] ?? null;
  return raw;
}

function normalizeKeyHighlightsBlock(block) {
  if (!block || block.__component !== "case-study.key-highlights") return null;

  const itemsRaw = Array.isArray(block.Item || block.item)
    ? block.Item || block.item
    : [];
  const items = itemsRaw
    .map((row) => {
      const r = flattenStrapiComponent(row) || row;
      if (!r) return null;
      const value = pickText(r, ["Value", "value"]);
      const label = pickText(r, ["Label", "label"]);
      if (!value && !label) return null;
      return { value, label };
    })
    .filter(Boolean);

  if (!items.length) return null;

  const isNumber = itemsRaw.some((row) => {
    const r = flattenStrapiComponent(row) || row;
    return r?.IsNumber === true || r?.isNumber === true;
  });

  return {
    variant: isNumber ? "number" : "text",
    items,
  };
}

function normalizeContentHtmlBlock(block) {
  if (!block || block.__component !== "shared.content-html") return "";
  return typeof block.htmlData === "string" ? block.htmlData.trim() : "";
}

function normalizeVideoBlock(block) {
  if (!block || block.__component !== "case-study.case-study-video") {
    return null;
  }
  const url = pickText(block, ["VideoURL", "videoURL", "videoUrl", "url"]);
  if (!url) return null;

  const thumbnail = resolveMediaUrl(block.thumbnail || block.Thumbnail) || "";

  return {
    url,
    src: url,
    videoUrl: url,
    ...(thumbnail ? { thumbnail } : {}),
  };
}

function normalizeGalleryBlock(block) {
  if (!block || block.__component !== "case-study.case-study-gallery") {
    return null;
  }

  const images = [];
  const main = block.mainImage || block.MainImage;
  const mainUrl = resolveMediaUrl(main);
  if (mainUrl) {
    images.push({
      src: mainUrl,
      alt:
        pickText(block, ["mainImageAlt", "MainImageAlt"]) ||
        resolveMediaAlt(main) ||
        "",
    });
  }

  const secondary = Array.isArray(block.secondaryImages)
    ? block.secondaryImages
    : Array.isArray(block.SecondaryImages)
      ? block.SecondaryImages
      : [];

  secondary.forEach((media) => {
    const src = resolveMediaUrl(media);
    if (!src) return;
    images.push({ src, alt: resolveMediaAlt(media) || "" });
  });

  if (images.length < 2) return null;
  return { images };
}

function normalizeApplicationsBlock(block) {
  if (!block || block.__component !== "case-study.applications") return null;

  const sectionTitle =
    pickText(block, ["title", "Title"]) || "Industry Applications";
  const cardsRaw = Array.isArray(block.Cards || block.cards)
    ? block.Cards || block.cards
    : [];

  const items = cardsRaw
    .map((row) => {
      const r = flattenStrapiComponent(row) || row;
      if (!r) return null;
      const title = pickText(r, ["cardTitle", "title", "Title"]);
      const subtitle = pickText(r, [
        "cardDescription",
        "description",
        "Description",
      ]);
      const imageMedia = r.image || r.Image;
      const imageUrl = resolveMediaUrl(imageMedia);
      if (!title && !subtitle && !imageUrl) return null;
      return {
        title,
        subtitle,
        images: imageUrl ? [imageUrl] : [],
      };
    })
    .filter(Boolean);

  if (!items.length) return null;
  return { sectionTitle, items };
}

function normalizeShareBlock(block) {
  if (!block || block.__component !== "case-study.share-section") return null;

  const links = [];
  const xUrl = pickText(block, ["xUrl", "XUrl", "twitterUrl"]);
  const linkedInUrl = pickText(block, [
    "linkedInUrl",
    "LinkedInUrl",
    "linkedinUrl",
  ]);
  const facebookUrl = pickText(block, ["facebookUrl", "FacebookUrl"]);

  if (xUrl) links.push({ platform: "x", href: xUrl });
  if (linkedInUrl) links.push({ platform: "linkedin", href: linkedInUrl });
  if (facebookUrl) links.push({ platform: "facebook", href: facebookUrl });

  if (!links.length) return null;
  return { title: "Share This Project", links };
}

function normalizeAuthorBlock(block) {
  const type = block?.__component;
  if (type !== "blog.author-section") {
    return null;
  }

  const raw =
    flattenStrapiComponent(block.author || block.Author) || block;

  const imageMedia =
    raw.image ||
    raw.photo ||
    raw.avatar ||
    raw.Image ||
    block.image ||
    block.photo ||
    block.avatar ||
    block.Image;
  const image = resolveMediaUrl(imageMedia) || "";
  const name = pickText(raw, ["name", "Name", "authorName"]) || pickText(block, ["name", "Name", "authorName"]);
  const role =
    pickText(raw, [
      "role",
      "Role",
      "jobTitle",
      "JobTitle",
      "designation",
      "Designation",
    ]) ||
    pickText(block, [
      "role",
      "Role",
      "jobTitle",
      "JobTitle",
      "title",
      "Title",
    ]);
  const bio =
    pickText(raw, ["bio", "Bio", "description", "Description"]) ||
    pickText(block, ["bio", "Bio", "description", "Description"]);
  const sectionTitle =
    pickText(raw, ["sectionTitle", "SectionTitle"]) ||
    pickText(block, ["sectionTitle", "SectionTitle"]) ||
    "About The Author";
  const imageAlt =
    pickText(raw, ["imageAlt", "ImageAlt"]) ||
    pickText(block, ["imageAlt", "ImageAlt"]) ||
    resolveMediaAlt(imageMedia) ||
    name ||
    "";

  if (!name && !bio && !image) return null;

  return {
    sectionTitle,
    name,
    role,
    bio,
    image,
    imageAlt,
  };
}

function normalizeDownloadBlock(block) {
  if (!block || block.__component !== "case-study.download-section") {
    return null;
  }

  const title = pickText(block, ["title", "Title"]) || "Download Casestudy:";
  const href = pickText(block, ["pdfUrl", "PdfUrl", "pdfURL", "fileUrl"]);
  const label =
    pickText(block, ["pdfLabel", "PdfLabel", "fileLabel"]) || "PDF";

  if (!href) return null;
  return {
    title,
    file: { href, label },
  };
}

/**
 * @param {Record<string, unknown>} block
 * @returns {{ type: string, data: unknown } | null}
 */
function normalizeCaseStudyDetailBlock(block) {
  const type = block?.__component;
  if (!type) return null;

  switch (type) {
    case "case-study.key-highlights": {
      const data = normalizeKeyHighlightsBlock(block);
      return data ? { type, data } : null;
    }
    case "shared.content-html": {
      const data = normalizeContentHtmlBlock(block);
      return data ? { type, data } : null;
    }
    case "case-study.case-study-video": {
      const data = normalizeVideoBlock(block);
      return data ? { type, data } : null;
    }
    case "case-study.case-study-gallery": {
      const data = normalizeGalleryBlock(block);
      return data ? { type, data } : null;
    }
    case "case-study.applications": {
      const data = normalizeApplicationsBlock(block);
      return data ? { type, data } : null;
    }
    case "case-study.share-section": {
      const data = normalizeShareBlock(block);
      return data ? { type, data } : null;
    }
    case "case-study.download-section": {
      const data = normalizeDownloadBlock(block);
      return data ? { type, data } : null;
    }
    case "blog.author-section": {
      const data = normalizeAuthorBlock(block);
      return data ? { type, data } : null;
    }
    default:
      return null;
  }
}

/**
 * @param {unknown[]} blocksRaw
 * @returns {Array<{ type: string, data: unknown }>}
 */
export function normalizeCaseStudyDetailBlocks(blocksRaw) {
  if (!Array.isArray(blocksRaw)) return [];
  return blocksRaw
    .map(normalizeCaseStudyDetailBlock)
    .filter((block) => block != null);
}

function normalizeHighlightSections(blocksRaw) {
  if (!Array.isArray(blocksRaw)) return [];

  const sections = [];
  for (const block of blocksRaw) {
    const section = normalizeKeyHighlightsBlock(block);
    if (section) sections.push(section);
  }
  return sections;
}

function normalizeBodyMarkdown(blocksRaw) {
  if (!Array.isArray(blocksRaw)) return "";

  for (const block of blocksRaw) {
    const html = normalizeContentHtmlBlock(block);
    if (html) return html;
  }

  return "";
}

function normalizeVideo(blocksRaw) {
  if (!Array.isArray(blocksRaw)) return null;

  for (const block of blocksRaw) {
    const data = normalizeVideoBlock(block);
    if (data) return data;
  }

  return null;
}

function normalizeGallery(blocksRaw) {
  if (!Array.isArray(blocksRaw)) return null;

  for (const block of blocksRaw) {
    const data = normalizeGalleryBlock(block);
    if (data) return data;
  }

  return null;
}

function normalizeApplications(blocksRaw) {
  if (!Array.isArray(blocksRaw)) return null;

  for (const block of blocksRaw) {
    const data = normalizeApplicationsBlock(block);
    if (data) return data;
  }

  return null;
}

function normalizeShare(blocksRaw) {
  if (!Array.isArray(blocksRaw)) return null;

  for (const block of blocksRaw) {
    const data = normalizeShareBlock(block);
    if (data) return data;
  }

  return null;
}

function normalizeDownload(blocksRaw) {
  if (!Array.isArray(blocksRaw)) return null;

  for (const block of blocksRaw) {
    const data = normalizeDownloadBlock(block);
    if (data) return data;
  }

  return null;
}

function normalizeAuthor(blocksRaw) {
  if (!Array.isArray(blocksRaw)) return null;

  for (const block of blocksRaw) {
    const data = normalizeAuthorBlock(block);
    if (data) return data;
  }

  return null;
}

const PROJECT_ACTION_BLOCK_TYPES = new Set([
  "case-study.share-section",
  "case-study.download-section",
]);

/**
 * Group consecutive share/download blocks into one project-actions block.
 * @param {Array<{ type: string, data: unknown }>} blocks
 * @returns {Array<{ type: string, data: unknown }>}
 */
export function coalesceProjectActionBlocks(blocks) {
  if (!Array.isArray(blocks) || !blocks.length) return [];

  /** @type {Array<{ type: string, data: unknown }>} */
  const result = [];
  let index = 0;

  while (index < blocks.length) {
    const block = blocks[index];

    if (!PROJECT_ACTION_BLOCK_TYPES.has(block.type)) {
      result.push(block);
      index += 1;
      continue;
    }

    /** @type {unknown} */
    let share = null;
    /** @type {unknown} */
    let download = null;

    while (index < blocks.length) {
      const current = blocks[index];

      if (current.type === "case-study.share-section") {
        share = current.data;
        index += 1;
      } else if (current.type === "case-study.download-section") {
        download = current.data;
        index += 1;
      } else {
        break;
      }
    }

    result.push({
      type: "case-study.project-actions",
      data: { share, download },
    });
  }

  return result;
}

/**
 * @param {{ type: string, data: unknown }} block
 */
export function caseStudyDetailBlockHasContent(block) {
  if (!block?.type) return false;

  switch (block.type) {
    case "case-study.key-highlights":
      return Boolean(block.data?.items?.length);
    case "shared.content-html":
      return typeof block.data === "string" && block.data.trim().length > 0;
    case "case-study.case-study-video":
      return Boolean(block.data?.url || block.data?.src);
    case "case-study.case-study-gallery": {
      const images = block.data?.images;
      return Array.isArray(images) && images.length >= 2;
    }
    case "case-study.applications":
      return Boolean(block.data?.items?.length);
    case "case-study.project-actions":
      return Boolean(
        block.data?.share?.links?.length || block.data?.download?.file?.href,
      );
    case "case-study.share-section":
      return Boolean(block.data?.links?.length);
    case "case-study.download-section":
      return Boolean(block.data?.file?.href);
    case "blog.author-section":
      return Boolean(block.data?.name);
    default:
      return false;
  }
}

/**
 * Build ordered blocks from legacy flat post fields (static fixtures).
 * @param {Record<string, unknown>} post
 * @returns {Array<{ type: string, data: unknown }>}
 */
export function buildLegacyCaseStudyBlocksFromPost(post) {
  if (!post || typeof post !== "object") return [];

  /** @type {Array<{ type: string, data: unknown }>} */
  const blocks = [];

  const highlightSections = Array.isArray(post.highlightSections)
    ? post.highlightSections.filter((s) => s?.items?.length)
    : [];

  for (const section of highlightSections) {
    blocks.push({ type: "case-study.key-highlights", data: section });
  }

  const bodyMarkdown =
    typeof post.bodyMarkdown === "string" ? post.bodyMarkdown.trim() : "";
  if (bodyMarkdown) {
    blocks.push({ type: "shared.content-html", data: bodyMarkdown });
  } else if (Array.isArray(post.body) && post.body.some(Boolean)) {
    blocks.push({ type: "case-study.structured-body", data: post.body });
  }

  if (post.video && (post.video.url || post.video.src)) {
    blocks.push({ type: "case-study.case-study-video", data: post.video });
  }

  const galleryImages = post.gallery?.images;
  if (Array.isArray(galleryImages) && galleryImages.length >= 2) {
    blocks.push({ type: "case-study.case-study-gallery", data: post.gallery });
  }

  if (post.applications?.items?.length) {
    blocks.push({
      type: "case-study.applications",
      data: post.applications,
    });
  }

  const hasShare = Boolean(post.share?.links?.length);
  const hasDownload = Boolean(post.download?.file?.href);

  if (hasShare || hasDownload) {
    blocks.push({
      type: "case-study.project-actions",
      data: {
        share: hasShare ? post.share : null,
        download: hasDownload ? post.download : null,
      },
    });
  }

  return blocks;
}

/**
 * @param {Record<string, unknown>} detailDoc
 * @param {Record<string, unknown>} [listingMeta]
 */
export function normalizeCaseStudyDetailItem(detailDoc, listingMeta = {}) {
  if (!detailDoc || typeof detailDoc !== "object") return null;

  const blocksRaw = Array.isArray(detailDoc.Blocks) ? detailDoc.Blocks : [];
  const blocks = normalizeCaseStudyDetailBlocks(blocksRaw);

  const bannerImageMedia =
    detailDoc.bannerImage || detailDoc.BannerImage || detailDoc.image;
  const bannerImage = resolveMediaUrl(bannerImageMedia) || "";

  const listingImage = listingMeta.image || "";
  const listingTitle = pickText(listingMeta, ["title"]);
  const listingExcerpt = pickText(listingMeta, ["excerpt"]);

  const gridImage = resolveGridImageFromDetailDoc(detailDoc, [
    "newsGridImage",
    "blogGridImage",
    "caseGridImage",
    "gridImage",
  ]);
  const bannerImageResolved =
    resolveMediaUrl(detailDoc.bannerImage || detailDoc.BannerImage) || "";
  const { tagLabel: docTagLabel, category: docCategory } =
    resolveCategoryFromDetailDoc(detailDoc);
  const docDate =
    pickText(listingMeta, ["date"]) ||
    formatListingDate(detailDoc.publishedAt || detailDoc.createdAt);

  const slugFromDoc = pickText(detailDoc, ["slug", "Slug"]);

  /** @type {Record<string, unknown>} */
  const post = {
    slug: slugFromDoc || listingMeta.slug || "",
    seo: detailDoc.seo ?? null,
    bannerTitle: pickText(detailDoc, ["bannerTitle", "BannerTitle"]),
    bannerLead: pickText(detailDoc, [
      "bannerDescription",
      "BannerDescription",
      "description",
    ]),
    bannerImage: bannerImage || listingImage || gridImage,
    bannerLabel: pickText(detailDoc, ["bannerLabel", "BannerLabel"]) || "Case Study",
    title: listingTitle || pickText(detailDoc, ["bannerTitle", "BannerTitle"]),
    excerpt:
      listingExcerpt ||
      pickText(detailDoc, ["bannerDescription", "BannerDescription"]),
    image: listingImage || gridImage || bannerImage,
    date: docDate,
    category:
      listingMeta.category && listingMeta.category !== "all"
        ? listingMeta.category
        : docCategory,
    tagLabel: pickText(listingMeta, ["tagLabel"]) || docTagLabel,
    buttonText: pickText(detailDoc, ["buttonText", "ButtonText"]),
    externalLink: resolveExternalLinkFromDetailDoc(detailDoc),
    openInNewTab: resolveOpenInNewTabFromDetailDoc(detailDoc),
    blocks,
    highlightSections: normalizeHighlightSections(blocksRaw),
    bodyMarkdown: normalizeBodyMarkdown(blocksRaw),
    video: normalizeVideo(blocksRaw),
    gallery: normalizeGallery(blocksRaw),
    applications: normalizeApplications(blocksRaw),
    share: normalizeShare(blocksRaw),
    download: normalizeDownload(blocksRaw),
    author: normalizeAuthor(blocksRaw),
    ...extractPageHeadFields(detailDoc),
  };

  return post;
}

/**
 * Published detail page is viewable when it has body blocks or at least banner fields.
 *
 * @param {Record<string, unknown> | null | undefined} post
 */
export function hasPublishableDetailPage(post) {
  if (!post || typeof post !== "object") return false;

  const slug = typeof post.slug === "string" ? post.slug.trim() : "";
  if (!slug) return false;

  if (hasCaseStudyDetailContent(post)) return true;

  return Boolean(
    pickText(post, ["bannerTitle", "title"]) ||
      post.bannerImage ||
      post.image,
  );
}

/**
 * @param {Record<string, unknown> | null | undefined} post
 */
export function hasCaseStudyDetailContent(post) {
  if (!post || typeof post !== "object") return false;

  if (Array.isArray(post.blocks) && post.blocks.length > 0) {
    return post.blocks.some(caseStudyDetailBlockHasContent);
  }

  const legacyBlocks = buildLegacyCaseStudyBlocksFromPost(post);
  if (legacyBlocks.some(caseStudyDetailBlockHasContent)) {
    return true;
  }

  if (typeof post.bodyMarkdown === "string" && post.bodyMarkdown.trim()) {
    return true;
  }

  if (
    Array.isArray(post.highlightSections) &&
    post.highlightSections.some((s) => s?.items?.length)
  ) {
    return true;
  }

  if (post.video && (post.video.url || post.video.src)) return true;

  const galleryImages = post.gallery?.images;
  if (Array.isArray(galleryImages) && galleryImages.length >= 2) return true;

  if (post.applications?.items?.length) return true;

  if (post.share?.links?.length) return true;

  if (post.download?.file?.href) return true;

  if (Array.isArray(post.body) && post.body.some(Boolean)) return true;

  return false;
}
