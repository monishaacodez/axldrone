import { cache } from "react";
import { buildStrapiFetchInit, STRAPI_TAG_BLOG } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import {
  getAllDetailSlugs,
  getDetailBySlug,
  isValidDetailSlug,
} from "@/components/content-listing/listingUtils";
import {
  getAllBlogSlugs as getStaticBlogSlugs,
  getBlogPostBySlug as getStaticBlogBySlug,
} from "@/constants/blogListing.content";
import { fetchBlogDetailBySlug } from "./fetchBlogDetailBySlug";
import { getBlogData } from "./getBlogData";
import { getAuthorFromPost } from "@/components/content-detail/ContentDetailAuthor";
import {
  hasCaseStudyDetailContent,
  normalizeCaseStudyDetailItem,
} from "./normalizeCaseStudyDetail";

function hasBlogDetailContent(post) {
  if (hasCaseStudyDetailContent(post)) return true;
  return Boolean(getAuthorFromPost(post)?.name);
}

function resolveStaticBlog(slug) {
  if (!slug) return null;
  const post = getStaticBlogBySlug(slug);
  if (!post || !hasBlogDetailContent(post)) return null;
  return post;
}

async function resolveBlogDetailFromApi(slug) {
  const doc = await fetchBlogDetailBySlug(slug);
  if (!doc) return null;
  const post = normalizeCaseStudyDetailItem(doc, {});
  if (!post || !hasBlogDetailContent(post)) return null;
  if (!post.slug) {
    post.slug = typeof doc.slug === "string" ? doc.slug.trim() : slug;
  }
  return post;
}

export const getBlogBySlug = cache(async (slug) => {
  if (!slug) return null;

  const fromApi = await resolveBlogDetailFromApi(slug);
  if (fromApi) return fromApi;

  const staticPost = resolveStaticBlog(slug);
  if (staticPost) return staticPost;

  const view = await getBlogData();
  if (view) {
    const post = getDetailBySlug(slug, view, view);
    if (post && hasBlogDetailContent(post)) return post;
  }

  return null;
});

export async function getAllBlogSlugs() {
  const view = await getBlogData();
  const slugs = new Set();

  if (view) {
    getAllDetailSlugs(view, view).forEach((s) => slugs.add(s));
  }

  const base = resolveStrapiOriginFromEnv();
  if (base) {
    try {
      const url = `${base.replace(/\/$/, "")}/api/blog-details?fields[0]=slug&pagination[pageSize]=200&status=published`;
      const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_BLOG]));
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

  return getStaticBlogSlugs();
}

export async function isValidBlogSlug(slug) {
  const view = await getBlogData();
  if (view && isValidDetailSlug(slug, view, view)) {
    const post = getDetailBySlug(slug, view, view);
    if (post && hasBlogDetailContent(post)) return true;
  }
  if (await resolveBlogDetailFromApi(slug)) return true;
  return Boolean(resolveStaticBlog(slug));
}
