import { notFound, redirect } from "next/navigation";
import ProductPageView from "@/components/product/ProductPageView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { getProductBySlug } from "@/lib/getProductBySlug";
import { findPdbVariantSlugsOnView } from "@/lib/pdb/pdbUrl";

/**
 * @param {string} slug
 * @param {string} [pdbTabSlug]
 */
export async function loadProductPageView(slug, pdbTabSlug = "") {
  const view = await getProductBySlug(slug);
  if (!view) return null;

  const tab = typeof pdbTabSlug === "string" ? pdbTabSlug.trim() : "";
  if (tab) {
    const allowed = findPdbVariantSlugsOnView(view);
    if (!allowed.length || !allowed.includes(tab)) {
      redirect(`/products/${slug}/`);
    }
    return { ...view, pdbVariantSlug: tab };
  }

  return view;
}

/**
 * @param {string} slug
 * @param {string} [pdbTabSlug]
 */
export function ProductRouteBody({ view, slug }) {
  if (!view) return null;

  return (
    <PageWithHeadExtras id={`product-${slug}`} view={view}>
      <ProductPageView view={view} />
    </PageWithHeadExtras>
  );
}

/**
 * @param {string} slug
 * @param {string} [pdbTabSlug]
 */
export async function renderProductRoute(slug, pdbTabSlug = "") {
  const view = await loadProductPageView(slug, pdbTabSlug);
  await requireCmsView(view);
  return <ProductRouteBody view={view} slug={slug} />;
}
