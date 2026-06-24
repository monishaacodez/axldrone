import { normalizeListingHref } from "./listingLinkUtils";

/** Shared listing data helpers — featured and posts are separate data sources. */

function getPosts(data) {
  return data?.items ?? data?.posts ?? [];
}

/** All grid cards from auto-populated listing (published detail entries). */
function getListingGridPosts(data) {
  if (!data || typeof data !== "object") return [];
  if (Array.isArray(data.listingGrid?.posts)) return data.listingGrid.posts;

  const blocks = Array.isArray(data.blocks) ? data.blocks : [];
  const gridBlock = blocks.find((block) => block?.type === "case-study.listing-grid");
  return Array.isArray(gridBlock?.data?.posts) ? gridBlock.data.posts : [];
}

function getFeaturedObjects(data, fallback) {
  const featured = data?.featured ?? fallback?.featured;

  if (!Array.isArray(featured) || !featured.length) {
    return [];
  }

  if (typeof featured[0] === "object" && featured[0]?.slug) {
    return featured;
  }

  return [];
}

/**
 * Grid listing: all posts, with featured slugs listed first (once each).
 * Same slug uses the full post record when it exists in `posts`.
 */
function mergeFeaturedWithPosts(data, fallback) {
  const posts = getPosts(data);
  const featured = getFeaturedObjects(data, fallback);

  if (!featured.length) {
    return posts;
  }

  const postBySlug = new Map(posts.map((item) => [item.slug, item]));
  const seen = new Set();
  const merged = [];

  featured.forEach((item) => {
    if (!item?.slug || seen.has(item.slug)) return;

    seen.add(item.slug);
    merged.push(postBySlug.get(item.slug) ?? item);
  });

  posts.forEach((item) => {
    if (!item?.slug || seen.has(item.slug)) return;

    seen.add(item.slug);
    merged.push(item);
  });

  return merged;
}

/** Grid filter + cards — posts plus featured (deduped, posts win on same slug). */
export function getListingItems(data, fallback) {
  return mergeFeaturedWithPosts(data, fallback);
}

/**
 * Detail pages — match `posts` first, then slider `featured`.
 * When both exist, featured copy fills banner fields; post supplies body/meta.
 */
export function getDetailBySlug(slug, data, fallback) {
  if (!slug) return null;

  const post = getPosts(data).find((item) => item.slug === slug);
  const gridPost = getListingGridPosts(data).find((item) => item.slug === slug);
  const featuredItem = getFeaturedObjects(data, fallback).find(
    (item) => item.slug === slug
  );

  const resolved = post ?? gridPost;
  if (!resolved && !featuredItem) return null;
  if (!resolved) return featuredItem;
  if (!featuredItem) return resolved;

  return {
    ...resolved,
    bannerTitle: resolved.bannerTitle ?? featuredItem.title,
    bannerLead: resolved.bannerLead ?? featuredItem.excerpt,
    bannerImage: resolved.bannerImage ?? featuredItem.image,
  };
}

/** @deprecated Use getDetailBySlug */
export function getItemBySlug(slug, data, fallback) {
  return getDetailBySlug(slug, data, fallback);
}

export function getAllDetailSlugs(data, fallback) {
  const seen = new Set();
  const slugs = [];

  [
    ...getFeaturedObjects(data, fallback),
    ...getPosts(data),
    ...getListingGridPosts(data),
  ].forEach((item) => {
    if (!item?.slug || seen.has(item.slug)) return;
    seen.add(item.slug);
    slugs.push(item.slug);
  });

  return slugs;
}

/** @deprecated Use getAllDetailSlugs */
export function getAllSlugs(data, fallback) {
  return getAllDetailSlugs(data, fallback);
}

export function isValidDetailSlug(slug, data, fallback) {
  return Boolean(getDetailBySlug(slug, data, fallback));
}

/** @deprecated Use isValidDetailSlug */
export function isValidSlug(slug, data, fallback) {
  return isValidDetailSlug(slug, data, fallback);
}

/** Latest Posts slider — `data.featured` only. */
export function getFeaturedItems(data, fallback) {
  return getFeaturedObjects(data, fallback);
}

function mergeFeaturedWithPublishedPosts(featured, data, fallback) {
  if (!featured.length) return featured;

  const posts = getPosts(data);
  const gridPosts = getListingGridPosts(data);
  const postBySlug = new Map();
  const postByLink = new Map();

  [...posts, ...gridPosts].forEach((post) => {
    if (!post) return;

    if (post.slug) {
      postBySlug.set(String(post.slug), post);
      postBySlug.set(String(post.slug).toLowerCase(), post);
    }

    for (const href of [post.link, post.externalLink, post.detailLink]) {
      const key = normalizeListingHref(href);
      if (key) postByLink.set(key, post);
    }
  });

  if (!postBySlug.size && !postByLink.size) return featured;

  return featured.map((item) => {
    const slugKey = item?.slug ? String(item.slug) : "";
    let match = slugKey
      ? postBySlug.get(slugKey) ?? postBySlug.get(slugKey.toLowerCase())
      : null;

    if (!match && item?.link) {
      match = postByLink.get(normalizeListingHref(item.link));
    }

    if (!match) return item;

    return {
      ...item,
      link: match.link ?? item.link,
      openInNewTab: match.openInNewTab ?? item.openInNewTab,
      externalLink: match.externalLink ?? item.externalLink,
    };
  });
}

export function getSliderItems(data, fallback) {
  const featured = getFeaturedItems(data, fallback);
  return mergeFeaturedWithPublishedPosts(featured, data, fallback);
}

export function getFilteredItems(category = "all", data, categories, fallback) {
  const items = getListingItems(data, fallback);

  if (!category || category === "all") {
    return items;
  }

  return items.filter((item) => item.category === category);
}

export function getCategoryLabel(value, categories = []) {
  return categories.find((item) => item.value === value)?.label ?? value;
}

/** Tag color from post/item data, then category config, then default. */
export function getCategoryTagColor(value, categories = []) {
  if (!value || value === "all") return null;

  return categories.find((item) => item.value === value)?.tagColor ?? "#edf0f3";
}

export function getItemTagColor(item, categories = []) {
  if (!item) return null;

  if (item.tagColor) return item.tagColor;

  return getCategoryTagColor(item.category, categories);
}
