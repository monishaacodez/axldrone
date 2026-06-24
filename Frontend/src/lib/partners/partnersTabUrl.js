import { redirect } from "next/navigation";
import { getPartnerData } from "@/lib/getPartnerData";
import {
  findPartnerPdbVariantSlugsOnView,
  getPreferredPartnerTabSlug,
} from "./partnerPdb";

export {
  findPartnerPdbVariantSlugsOnView,
  getPreferredPartnerTabSlug,
  findPartnerPdbVariantOnView,
} from "./partnerPdb";

/**
 * Public href for a partner route (document slug or legacy PDB tab slug).
 * @param {string} slug
 * @returns {string | null}
 */
export function partnersTabHref(slug) {
  const segment = (slug || "").trim().replace(/^\/+|\/+$/g, "");
  if (!segment) return null;
  return `/${segment}/`;
}

/** @deprecated alias */
export function partnersPageHref(pageSlug) {
  return partnersTabHref(pageSlug);
}

/**
 * Resolve active PDB tab from the URL path.
 * Legacy: /partners/ and /resellers/ are PDB tab slugs on a shared document.
 * New: /{partnerEntrySlug}/ when each Partner collection row has its own slug.
 *
 * @param {string} pathname
 * @param {Array<{ id?: string }>} variants
 */
export function resolvePartnersTabFromPathname(pathname, variants) {
  const ids = (variants || []).map((v) => v.id).filter(Boolean);
  const segment =
    (pathname || "").split("?")[0].split("/").filter(Boolean)[0] || "";

  if (segment && ids.includes(segment)) {
    return { activeSlug: segment, pageBase: `/${segment}/` };
  }

  const fallback = ids.includes("partners") ? "partners" : ids[0] || "";
  return {
    activeSlug: fallback,
    pageBase: fallback ? `/${fallback}/` : "/",
  };
}

/**
 * @param {string} legacySlug
 * @param {string[]} partnerRouteSlugs
 * @returns {string | null}
 */
export function resolveLegacyPartnersTabRedirect(legacySlug, partnerRouteSlugs = []) {
  const legacy = (legacySlug || "").trim();
  if (!legacy) return null;

  if (legacy === "technology-academic") {
    if (partnerRouteSlugs.includes("partners")) {
      return partnersTabHref("partners");
    }
    return partnerRouteSlugs[0] ? partnersTabHref(partnerRouteSlugs[0]) : null;
  }

  if (legacy === "resellers" && partnerRouteSlugs.includes("resellers")) {
    return partnersTabHref("resellers");
  }

  return null;
}

/**
 * @param {string} routeSlug — URL segment: Partner entry slug or legacy PDB tab slug
 */
export async function loadPartnerPageView(routeSlug = "") {
  const segment = typeof routeSlug === "string" ? routeSlug.trim() : "";
  if (!segment) return null;

  const view = await getPartnerData(segment);
  if (!view) return null;

  const allowed = findPartnerPdbVariantSlugsOnView(view);
  const pdbVariantSlug =
    typeof view.pdbVariantSlug === "string" && view.pdbVariantSlug.trim()
      ? view.pdbVariantSlug.trim()
      : allowed.includes(segment)
        ? segment
        : getPreferredPartnerTabSlug(view);

  if (allowed.length && pdbVariantSlug && !allowed.includes(pdbVariantSlug)) {
    const preferred = getPreferredPartnerTabSlug(view);
    redirect(preferred ? partnersTabHref(preferred) : "/");
  }

  return { ...view, pdbVariantSlug };
}
