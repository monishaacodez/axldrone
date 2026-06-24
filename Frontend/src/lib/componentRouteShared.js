import { notFound, redirect } from "next/navigation";
import ComponentPageView from "@/components/component/ComponentPageView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { STATIC_COMPONENT_PAGE_VIEW } from "@/lib/componentPageStaticBackup";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { getComponentPageBySlug } from "@/lib/getComponentPageBySlug";
import { findPdbVariantSlugsOnView } from "@/lib/pdb/pdbUrl";

/**
 * @param {string} slug
 * @param {string} [pdbTabSlug]
 */
export async function loadComponentPageView(slug, pdbTabSlug = "") {
  if (process.env.NEXT_PUBLIC_COMPONENT_PAGE_STATIC === "1") {
    const tab = typeof pdbTabSlug === "string" ? pdbTabSlug.trim() : "";
    return tab && STATIC_COMPONENT_PAGE_VIEW
      ? { ...STATIC_COMPONENT_PAGE_VIEW, pdbVariantSlug: tab }
      : STATIC_COMPONENT_PAGE_VIEW;
  }

  const view = await getComponentPageBySlug(slug);
  if (!view) return null;

  const tab = typeof pdbTabSlug === "string" ? pdbTabSlug.trim() : "";
  if (tab) {
    const allowed = findPdbVariantSlugsOnView(view);
    if (!allowed.length || !allowed.includes(tab)) {
      redirect(`/component/${slug}/`);
    }
    return { ...view, pdbVariantSlug: tab };
  }

  return view;
}

/**
 * @param {{ customCss?: string }} view
 * @param {string} slug
 */
export function ComponentRouteBody({ view, slug }) {
  if (!view) return null;

  return (
    <PageWithHeadExtras id={`component-${slug}`} view={view}>
      <ComponentPageView view={view} />
    </PageWithHeadExtras>
  );
}

/**
 * @param {string} slug
 * @param {string} [pdbTabSlug]
 */
export async function renderComponentRoute(slug, pdbTabSlug = "") {
  const view = await loadComponentPageView(slug, pdbTabSlug);
  await requireCmsView(view);
  return <ComponentRouteBody view={view} slug={slug} />;
}
