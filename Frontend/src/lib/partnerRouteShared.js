import PartnerPageView from "@/components/partners/PartnerPageView";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { loadPartnerPageView } from "@/lib/partners/partnersTabUrl";

/**
 * @param {string} routeSlug
 */
export async function renderPartnerRoute(routeSlug = "") {
  const view = await loadPartnerPageView(routeSlug);
  await requireCmsView(view);
  return <PartnerPageView view={view} />;
}

/**
 * @param {string} routeSlug
 */
export async function buildPartnerPageMetadata(routeSlug = "") {
  const { getPartnerData } = await import("@/lib/getPartnerData");
  const { findPartnerPdbVariantOnView } = await import("@/lib/partners/partnerPdb");
  const { getGlobal } = await import("@/lib/getGlobal");
  const { normalizeGlobal } = await import("@/lib/normalizeGlobal");

  const segment = typeof routeSlug === "string" ? routeSlug.trim() : "";
  const view = await getPartnerData(segment);
  if (!view) return {};

  const global = await getGlobal();
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? {
    title: "",
    description: "",
    image: "",
  };

  const pdbTab =
    typeof view.pdbVariantSlug === "string" ? view.pdbVariantSlug.trim() : "";
  const variant = pdbTab ? findPartnerPdbVariantOnView(view, pdbTab) : null;
  const pageTitle =
    variant?.label ||
    view.banner?.title ||
    view.title ||
    siteDefaults.title ||
    "Partners";
  const description =
    view.banner?.lead || siteDefaults.description || "";

  return {
    title: pageTitle,
    description,
  };
}
