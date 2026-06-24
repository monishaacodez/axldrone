import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";
import {
  buildPdbTabCanonicalUrl,
  findPdbVariantOnView,
} from "@/lib/pdb/pdbUrl";

/**
 * SEO metadata for a PDB tab subpage (/component/{slug}/{pdbTab}/ or /products/{slug}/{pdbTab}/).
 * Canonical always points to the current tab URL (not the parent page).
 *
 * @param {Object} input
 * @param {Record<string, unknown>} input.view
 * @param {string} input.slug
 * @param {string} input.pdbTab
 * @param {'component' | 'products'} input.routePrefix
 * @param {{ title?: string, description?: string, image?: string }} [input.siteDefaults]
 */
export function buildPdbTabPageMetadata({
  view,
  slug,
  pdbTab,
  routePrefix,
  siteDefaults = {},
}) {
  const variant = findPdbVariantOnView(view, pdbTab);
  const pageTitle =
    typeof view?.title === "string" ? view.title.trim() : String(slug || "").trim();
  const tabLabel = variant?.label || String(pdbTab || "").trim();
  const title =
    tabLabel && pageTitle ? `${tabLabel} | ${pageTitle}` : tabLabel || pageTitle;

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = buildPdbTabCanonicalUrl(siteBase, routePrefix, slug, pdbTab);

  return buildMetadataFromStrapi({
    strapiSeo: view?.seo,
    fallback: {
      title,
      description: "",
      canonical,
    },
    siteDefaults,
    options: { absoluteTitle: false, preferFallbackCanonical: true },
    keywords: typeof view?.metaKeywords === "string" ? view.metaKeywords : "",
    extraSeoHead: resolveExtraSeoHeadFromView(view),
  });
}
