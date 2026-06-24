import { getComponentPageBySlug } from "@/lib/getComponentPageBySlug";
import { getComponentPageSlugs } from "@/lib/getComponentPageSlugs";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";
import { STATIC_COMPONENT_PAGE_VIEW } from "@/lib/componentPageStaticBackup";
import { renderComponentRoute } from "@/lib/componentRouteShared";

export const revalidate = 0;

export async function generateStaticParams() {
  const slugs = await getComponentPageSlugs();
  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = true;

/**
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export async function generateMetadata({ params }) {
  const { slug } = await params;

  if (process.env.NEXT_PUBLIC_COMPONENT_PAGE_STATIC === "1") {
    const view = STATIC_COMPONENT_PAGE_VIEW;
    const global = await getGlobal();
    const g = global?.data ?? normalizeGlobal({ data: {} });
    const siteDefaults = g?.seoDefaults ?? {
      title: "",
      description: "",
      image: "",
    };
    const siteBase = getSiteBaseUrl().replace(/\/$/, "");
    const canonical = siteBase
      ? `${siteBase}/component/${slug}/`
      : `/component/${slug}/`;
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

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase
    ? `${siteBase}/component/${slug}/`
    : `/component/${slug}/`;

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
 * /component/{slug}/ — base component page.
 * Legacy `?pdb=` redirects are handled client-side in ComponentPageView.
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export default async function ComponentPageRoute({ params }) {
  const { slug } = await params;
  return renderComponentRoute(slug);
}
