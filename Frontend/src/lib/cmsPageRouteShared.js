import { getGlobal } from "@/lib/getGlobal";
import { getPageBySlug } from "@/lib/getPageBySlug";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";

/**
 * @param {string} slug
 */
export async function buildCmsPageMetadata(slug) {
  const [view, global] = await Promise.all([getPageBySlug(slug), getGlobal()]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  if (!view) {
    return {};
  }

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const path = `/${view.slug}/`;
  const canonical = siteBase ? `${siteBase}${path}` : path;

  return buildMetadataFromStrapi({
    strapiSeo: view.seo,
    fallback: {
      title: view.banner?.title || view.title || view.slug,
      description: view.banner?.lead || "",
      canonical,
    },
    siteDefaults,
    keywords: view.metaKeywords || "",
    extraSeoHead: resolveExtraSeoHeadFromView(view),
  });
}
