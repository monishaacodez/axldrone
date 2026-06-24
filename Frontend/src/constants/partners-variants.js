import {
  partnersTabHref,
  findPartnerPdbVariantSlugsOnView,
  getPreferredPartnerTabSlug,
} from "@/lib/partners/partnersTabUrl";

export const PARTNERS_DEFAULT_SLUG = "partners";

export const PARTNERS_BASE_PATH = "/partners";

export function partnersVariantHref(slug) {
  return partnersTabHref(slug) || "/";
}

/**
 * @deprecated Validate against Strapi via findPartnerPdbVariantSlugsOnView(view)
 * @param {string} slug
 * @param {string[]} [knownSlugs]
 */
export function isValidPartnersVariantSlug(slug, knownSlugs = []) {
  if (!knownSlugs.length) return false;
  return knownSlugs.includes(slug);
}

export {
  findPartnerPdbVariantSlugsOnView,
  getPreferredPartnerTabSlug,
  partnersTabHref,
};
