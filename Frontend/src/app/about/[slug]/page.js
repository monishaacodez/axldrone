import { requireCmsView } from "@/lib/cmsUnavailable";
import AboutPageView from "@/components/about/AboutPageView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { getAllAboutSlugs, getAboutBySlug } from "@/lib/getAboutBySlug";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";

export const revalidate = 0;

export async function generateStaticParams() {
  const slugs = await getAllAboutSlugs();
  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = true;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [view, global] = await Promise.all([getAboutBySlug(slug), getGlobal()]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase ? `${siteBase}/about/${slug}/` : `/about/${slug}/`;

  if (!view) {
    return { title: "About | AxlDrone" };
  }

  const banner = view.banner || {};
  return buildMetadataFromStrapi({
    strapiSeo: view.seo,
    fallback: {
      title: banner.heading || slug,
      description: banner.lead || "",
      canonical,
    },
    siteDefaults,
    extraSeoHead: resolveExtraSeoHeadFromView(view),
  });
}

export default async function AboutSlugPage({ params }) {
  const { slug } = await params;
  const view = await requireCmsView(await getAboutBySlug(slug));

  return (
    <PageWithHeadExtras id={`about-${slug}`} view={view}>
      <AboutPageView view={view} />
    </PageWithHeadExtras>
  );
}
