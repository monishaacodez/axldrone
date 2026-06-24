/**
 * Shared Strapi v5 REST query params for collection reads.
 * @param {Record<string, string | number | undefined>} [extra]
 * @returns {URLSearchParams}
 */
export function buildStrapiListQuery(extra = {}) {
  const qs = new URLSearchParams();
  qs.set("pLevel", String(extra.pLevel ?? 12));
  qs.set("status", "published");
  qs.set("pagination[pageSize]", String(extra.pageSize ?? 200));
  if (extra.slug) {
    qs.set("filters[slug][$eq]", String(extra.slug).trim());
  }
  return qs;
}

/**
 * Query params for single-type reads (Home, Contact, etc.).
 * @param {Record<string, string | number | undefined>} [extra]
 * @returns {URLSearchParams}
 */
export function buildStrapiSingleTypeQuery(extra = {}) {
  const qs = new URLSearchParams();
  qs.set("pLevel", String(extra.pLevel ?? 10));
  qs.set("status", "published");
  return qs;
}
