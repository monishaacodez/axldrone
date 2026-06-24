import { getProductBySlug } from "@/lib/getProductBySlug";
import { getProductSlugs } from "@/lib/getProductSlugs";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";
import { renderProductRoute } from "@/lib/productRouteShared";

export const revalidate = 0;

export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

/** Literal required by Next.js segment config; allows new Strapi slugs in dev / SSR. */
export const dynamicParams = true;

/**
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [view, global] = await Promise.all([
    getProductBySlug(slug),
    getGlobal(),
  ]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  if (!view) {
    return {};
  }

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase ? `${siteBase}/products/${slug}/` : `/products/${slug}/`;

  return buildMetadataFromStrapi({
    strapiSeo: view.seo,
    fallback: {
      title: view.title || slug,
      description: "",
      canonical,
    },
    siteDefaults,
    options: { absoluteTitle: false },
    keywords: view.metaKeywords || "",
    extraSeoHead: resolveExtraSeoHeadFromView(view),
  });
}

/**
 * /products/{slug}/ — base product page (no PDB tab in path).
 * Legacy `?pdb=` redirects are handled client-side in ProductPageView.
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export default async function ProductRoutePage({ params }) {
  const { slug } = await params;
  return renderProductRoute(slug);
}
