import { getPartnerPageSlugs } from "./getPartnerPageSlugs";

/**
 * Static export rejects empty `generateStaticParams`.
 * @template T
 * @param {T[]} params
 * @param {() => T[]} fallback
 */
function withStaticExportFallback(params, fallback) {
  return params.length > 0 ? params : fallback();
}

/**
 * Partner page paths: /{slug}/ (one Strapi Partner entry per slug).
 * @returns {Promise<Array<{ partnerTab: string }>>}
 */
export async function generatePartnerTabStaticParams() {
  const slugs = await getPartnerPageSlugs();
  const out = slugs.map((partnerTab) => ({ partnerTab }));
  return withStaticExportFallback(out, () => [
    { partnerTab: "partners" },
    { partnerTab: "resellers" },
  ]);
}
