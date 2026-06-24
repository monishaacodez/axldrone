import { requireCmsView } from "@/lib/cmsUnavailable";
import IndustryPageView from "@/components/industry/IndustryPageView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { getIndustryBySlug } from "@/lib/getIndustryBySlug";
import { getIndustrySlugs } from "@/lib/getIndustrySlugs";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";

export const revalidate = 0;

export async function generateStaticParams() {
  const slugs = await getIndustrySlugs();
  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = true;

/**
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [view, global] = await Promise.all([
    getIndustryBySlug(slug),
    getGlobal(),
  ]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  if (!view) return {};

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase
    ? `${siteBase}/industry/${slug}/`
    : `/industry/${slug}/`;

  return buildMetadataFromStrapi({
    strapiSeo: view.seo,
    fallback: {
      title: view.title || slug,
      description: view.description || "",
      canonical,
    },
    siteDefaults,
    options: { absoluteTitle: false },
    extraSeoHead: resolveExtraSeoHeadFromView(view),
  });
}

/**
 * /industry/{slug}/ — dynamic industry page
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export default async function IndustryBySlugPage({ params }) {
  const { slug } = await params;
  const view = await requireCmsView(await getIndustryBySlug(slug));

  return (
    <PageWithHeadExtras id={`industry-${slug}`} view={view}>
      <IndustryPageView view={view} />
    </PageWithHeadExtras>
  );
}

