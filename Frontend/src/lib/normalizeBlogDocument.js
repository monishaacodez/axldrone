import { extractPageHeadFields } from "./pageHeadFields";
import { normalizeCtaBanner } from "./normalizeProduct";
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
    openInNewTab: Boolean(a.openInNewTab),
  };
  const df =
    typeof a.downloadFilename === "string" && a.downloadFilename.trim()
      ? a.downloadFilename.trim()
      : "";
  if (df) item.download = df;
  return item;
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

function normalizeBanner(doc) {
  if (!doc || typeof doc !== "object") return null;
  const bannerImageMedia =
    doc.BannerImage || doc.bannerImage || doc.Image || doc.image;
  const image = resolveMediaUrl(bannerImageMedia) || "";
  const title = pickText(doc, [
    "BannerTitle",
    "bannerTitle",
    "title",
    "Title",
  ]);
  const lead = pickText(doc, [
    "BannerDescription",
    "bannerDescription",
    "description",
    "Description",
  ]);
  const imageAlt =
    pickText(doc, [
      "BannerImageAlt",
      "bannerImageAlt",
      "imageAlt",
      "ImageAlt",
    ]) ||
    resolveMediaAlt(bannerImageMedia) ||
    "";
  if (!title && !lead && !image) return null;
  return { title, lead, image, imageAlt };
}

function normalizeLatestPosts(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const sectionTitle = pickText(m, [
    "postTitle",
    "PostTitle",
    "title",
    "Title",
  ]);
  const postsRaw = Array.isArray(m.Posts || m.posts) ? m.Posts || m.posts : [];
  const featured = postsRaw
    .map((row, index) => {
      const r = flattenStrapiComponent(row) || row;
      if (!r) return null;
      const title = pickText(r, ["postTilte", "postTitle", "title", "Title"]);
      const excerpt = pickText(r, [
        "postDescription",
        "description",
        "Description",
        "excerpt",
      ]);
      const postImage = r.postImage || r.image || r.Image;
      const image = resolveMediaUrl(postImage) || "";
      const imageAlt =
        pickText(r, ["postImageAlt", "imageAlt", "ImageAlt"]) ||
        resolveMediaAlt(postImage) ||
        "";
      const linkSlug = slugFromLink(r.Link || r.link);
      const slug =
        linkSlug ||
        slugify(title) ||
        r.documentId ||
        r.id ||
        `post-${index}`;
      const link = pickText(r, ["Link", "link"]);
      const action = mapProductAction(r.Button || r.button);
      if (!title && !excerpt && !image) return null;
      return {
        id: r.id ?? r.documentId ?? `post-${index}`,
        slug: String(slug),
        title,
        excerpt,
        image,
        imageAlt,
        link,
        action,
        openInNewTab: action?.openInNewTab,
      };
    })
    .filter(Boolean);
  if (!featured.length && !sectionTitle) return null;
  return { sectionTitle, featured };
}

const EMPTY_BANNER = { title: "", lead: "", image: "", imageAlt: "" };

/**
 * @param {Record<string, unknown>} doc
 */
export function normalizeBlogDocument(doc) {
  if (!doc || typeof doc !== "object") {
    return {
      banner: EMPTY_BANNER,
      latestPosts: null,
      listingGridTitle: "Blog insights",
      slider: { sectionTitle: "Latest Posts" },
      listing: { sectionTitle: "Blog insights", defaultCategory: "all" },
      featured: [],
      posts: [],
      categories: [{ value: "all", label: "All" }],
      customCss: "",
      blocks: [],
    };
  }

  const blocksRaw = Array.isArray(doc.Blocks) ? doc.Blocks : [];
  const findBlock = (componentName) =>
    blocksRaw.find((block) => block?.__component === componentName);

  const banner = normalizeBanner(doc) || EMPTY_BANNER;
  const latestPosts = normalizeLatestPosts(
    findBlock("case-study.latest-posts"),
  );
  const listingGridTitle = pickText(doc, [
    "ListingGridTitle",
    "listingGridTitle",
  ]);

  const featured = latestPosts?.featured ?? [];
  const sliderSectionTitle =
    latestPosts?.sectionTitle ?? "Latest Posts";
  const sectionTitle = listingGridTitle || "Blog insights";

  const blocks = blocksRaw
    .map((block) => {
      const type = block?.__component;
      if (!type) return null;
      switch (type) {
        case "case-study.latest-posts": {
          const data = normalizeLatestPosts(block);
          if (!data) return null;
          return {
            type,
            data: {
              slider: { sectionTitle: data.sectionTitle ?? sliderSectionTitle },
              featured: data.featured ?? [],
            },
          };
        }
        case "shared.content-html":
          return {
            type,
            data:
              typeof block.htmlData === "string" ? block.htmlData.trim() : "",
          };
        case "product.cta-banner-block": {
          const data = normalizeCtaBanner(block);
          if (!data) return null;
          return { type, data };
        }
        default:
          return null;
      }
    })
    .filter((block) => block?.data);

  return {
    banner,
    latestPosts,
    listingGridTitle: sectionTitle,
    slider: { sectionTitle: sliderSectionTitle },
    listing: {
      sectionTitle,
      defaultCategory: "all",
    },
    featured,
    posts: [],
    categories: [{ value: "all", label: "All" }],
    blocks,
    seo: doc.seo ?? null,
    ...extractPageHeadFields(doc),
  };
}
