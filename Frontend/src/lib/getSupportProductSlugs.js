import { buildStrapiFetchInit, STRAPI_TAG_SUPPORT } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { getCatalogProductSlugs } from "./prepareSupportData";

/**
 * Published product slugs from Support → Product catalog block.
 * @returns {Promise<{ slug: string }[]>}
 */
export async function getSupportProductSlugs() {
  const base = resolveStrapiOriginFromEnv();
  if (!base) return [];

  try {
    const res = await fetch(`${base}/api/support`, buildStrapiFetchInit([STRAPI_TAG_SUPPORT]));
    if (!res.ok) return [];
    const support = await res.json();
    return getCatalogProductSlugs(support).map((slug) => ({ slug }));
  } catch {
    return [];
  }
}
