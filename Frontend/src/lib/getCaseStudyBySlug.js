import { buildStrapiFetchInit, STRAPI_TAG_CASE_STUDY } from "./strapiCache";
import { cache } from "react";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import {
  getAllDetailSlugs,
  getDetailBySlug,
  isValidDetailSlug,
} from "@/components/content-listing/listingUtils";
import {
  getAllCaseStudySlugs as getStaticCaseStudySlugs,
  getCaseStudyBySlug as getStaticCaseStudyBySlug,
} from "@/constants/caseStudyListing.content";
import { fetchCaseStudyDetailBySlug } from "./fetchCaseStudyDetailBySlug";
import { getCaseStudyData } from "./getCaseStudyData";
import {
  hasPublishableDetailPage,
  normalizeCaseStudyDetailItem,
} from "./normalizeCaseStudyDetail";

function resolveStaticCaseStudy(slug) {
  if (!slug) return null;
  const post = getStaticCaseStudyBySlug(slug);
  if (!post || !hasPublishableDetailPage(post)) return null;
  return post;
}

async function resolveCaseStudyDetailFromApi(slug) {
  const doc = await fetchCaseStudyDetailBySlug(slug);
  if (!doc) return null;
  const post = normalizeCaseStudyDetailItem(doc, {});
  if (!post || !hasPublishableDetailPage(post)) return null;
  if (!post.slug) {
    post.slug = typeof doc.slug === "string" ? doc.slug.trim() : slug;
  }
  return post;
}

export const getCaseStudyBySlug = cache(async (slug) => {
  if (!slug) return null;

  const fromApi = await resolveCaseStudyDetailFromApi(slug);
  if (fromApi) return fromApi;

  const view = await getCaseStudyData();
  if (view) {
    const post = getDetailBySlug(slug, view, view);
    if (post && hasPublishableDetailPage(post)) return post;
  }

  return resolveStaticCaseStudy(slug);
});

export async function getAllCaseStudySlugs() {
  const view = await getCaseStudyData();
  const slugs = new Set();

  if (view) {
    getAllDetailSlugs(view, view).forEach((s) => slugs.add(s));
  }

  const base = resolveStrapiOriginFromEnv();
  if (base) {
    try {
      const url = `${base.replace(/\/$/, "")}/api/case-study-details?fields[0]=slug&pagination[pageSize]=200&status=published`;
      const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_CASE_STUDY]));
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

  return getStaticCaseStudySlugs();
}

export async function isValidCaseStudySlug(slug) {
  if (await resolveCaseStudyDetailFromApi(slug)) return true;

  const view = await getCaseStudyData();
  if (view && isValidDetailSlug(slug, view, view)) {
    const post = getDetailBySlug(slug, view, view);
    if (post && hasPublishableDetailPage(post)) return true;
  }

  return Boolean(resolveStaticCaseStudy(slug));
}
