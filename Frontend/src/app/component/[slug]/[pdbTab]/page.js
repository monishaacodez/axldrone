import { getComponentPageBySlug } from "@/lib/getComponentPageBySlug";
import { generateComponentPdbTabStaticParams } from "@/lib/generatePdbTabStaticParams";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { buildPdbTabPageMetadata } from "@/lib/pdb/buildPdbTabMetadata";
import { STATIC_COMPONENT_PAGE_VIEW } from "@/lib/componentPageStaticBackup";
import { renderComponentRoute } from "@/lib/componentRouteShared";

export const dynamicParams = true;

export async function generateStaticParams() {
  return generateComponentPdbTabStaticParams();
}

/**
 * @param {{ params: Promise<{ slug: string, pdbTab: string }> }} props
 */
export async function generateMetadata({ params }) {
  const { slug, pdbTab } = await params;

  if (process.env.NEXT_PUBLIC_COMPONENT_PAGE_STATIC === "1") {
    const global = await getGlobal();
    const g = global?.data ?? normalizeGlobal({ data: {} });
    const siteDefaults = g?.seoDefaults ?? {
      title: "",
      description: "",
      image: "",
    };
    return buildPdbTabPageMetadata({
      view: STATIC_COMPONENT_PAGE_VIEW,
      slug,
      pdbTab,
      routePrefix: "component",
      siteDefaults,
    });
  }

  const [view, global] = await Promise.all([
    getComponentPageBySlug(slug),
    getGlobal(),
  ]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? {
    title: "",
    description: "",
    image: "",
  };

  if (!view) {
    return {};
  }

  return buildPdbTabPageMetadata({
    view,
    slug,
    pdbTab,
    routePrefix: "component",
    siteDefaults,
  });
}

/**
 * /component/{slug}/{pdbTab}/ — component page with PDB tab in URL.
 * @param {{ params: Promise<{ slug: string, pdbTab: string }> }} props
 */
export default async function ComponentPdbTabRoutePage({ params }) {
  const { slug, pdbTab } = await params;
  return renderComponentRoute(slug, pdbTab);
}
