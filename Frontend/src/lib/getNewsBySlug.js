import { cache } from "react";
import { buildStrapiFetchInit, STRAPI_TAG_NEWS } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import {
  getAllDetailSlugs,
  getDetailBySlug,
  isValidDetailSlug,
} from "@/components/content-listing/listingUtils";
import {
  getAllNewsSlugs as getStaticNewsSlugs,
  getNewsPostBySlug as getStaticNewsBySlug,
} from "@/constants/newsListing.content";
import { fetchNewsDetailBySlug } from "./fetchNewsDetailBySlug";
import { getNewsData } from "./getNewsData";
import {
  hasPublishableDetailPage,
  normalizeCaseStudyDetailItem,
} from "./normalizeCaseStudyDetail";

function resolveStaticNews(slug) {
  if (!slug) return null;
  const post = getStaticNewsBySlug(slug);
  if (!post || !hasPublishableDetailPage(post)) return null;
  return post;
}

async function resolveNewsDetailFromApi(slug) {
  const doc = await fetchNewsDetailBySlug(slug);
  if (!doc) return null;
  const post = normalizeCaseStudyDetailItem(doc, {});
  if (!post || !hasPublishableDetailPage(post)) return null;
  if (!post.slug) {
    post.slug = typeof doc.slug === "string" ? doc.slug.trim() : slug;
  }
  if (!post.bannerLabel || post.bannerLabel === "Case Study") {
    post.bannerLabel = "News";
  }
  return post;
}

export const getNewsBySlug = cache(async (slug) => {
  if (!slug) return null;

  const fromApi = await resolveNewsDetailFromApi(slug);
  if (fromApi) return fromApi;

  const staticPost = resolveStaticNews(slug);
  if (staticPost) return staticPost;

  const view = await getNewsData();
  if (view) {
    const post = getDetailBySlug(slug, view, view);
    if (post && hasPublishableDetailPage(post)) return post;
  }

  return null;
});

export async function getAllNewsSlugs() {
  const view = await getNewsData();
  const slugs = new Set();

  if (view) {
    getAllDetailSlugs(view, view).forEach((s) => slugs.add(s));
  }

  const base = resolveStrapiOriginFromEnv();
  if (base) {
    try {
      const url = `${base.replace(/\/$/, "")}/api/news-details?fields[0]=slug&pagination[pageSize]=200&status=published`;
      const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_NEWS]));
      if (res.ok) {
        const json = await res.json();
        const rows = Array.isArray(json?.data) ? json.data : [];
        for (const row of rows) {
          const s =
            typeof row?.slug === "string"
              ? row.slug.trim()
              : typeof row?.attributes?.slug === "string"
                ? row.attributes.slug.trim()
                : "";
          if (s) slugs.add(s);
        }
      }
    } catch {
      // listing slugs still returned
    }
  }

  if (slugs.size) return Array.from(slugs);

  return getStaticNewsSlugs();
}

export async function isValidNewsSlug(slug) {
  const view = await getNewsData();
  if (view && isValidDetailSlug(slug, view, view)) {
    const post = getDetailBySlug(slug, view, view);
    if (post && hasPublishableDetailPage(post)) return true;
  }
  if (await resolveNewsDetailFromApi(slug)) return true;
  return Boolean(resolveStaticNews(slug));
}
