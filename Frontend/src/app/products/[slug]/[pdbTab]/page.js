import { getProductBySlug } from "@/lib/getProductBySlug";
import { generateProductPdbTabStaticParams } from "@/lib/generatePdbTabStaticParams";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { buildPdbTabPageMetadata } from "@/lib/pdb/buildPdbTabMetadata";
import { renderProductRoute } from "@/lib/productRouteShared";

export const dynamicParams = true;

/** PDB tab URLs: /products/{slug}/{pdbTab}/ */
export async function generateStaticParams() {
  return generateProductPdbTabStaticParams();
}

/**
 * @param {{ params: Promise<{ slug: string, pdbTab: string }> }} props
 */
export async function generateMetadata({ params }) {
  const { slug, pdbTab } = await params;
  const [view, global] = await Promise.all([
    getProductBySlug(slug),
    getGlobal(),
  ]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  if (!view) {
    return {};
  }

  return buildPdbTabPageMetadata({
    view,
    slug,
    pdbTab,
    routePrefix: "products",
    siteDefaults,
  });
}

/**
 * @param {{ params: Promise<{ slug: string, pdbTab: string }> }} props
 */
export default async function ProductPdbTabRoutePage({ params }) {
  const { slug, pdbTab } = await params;
  return renderProductRoute(slug, pdbTab);
}
