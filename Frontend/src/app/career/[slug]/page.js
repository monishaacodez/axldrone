import { requireCmsView } from "@/lib/cmsUnavailable";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { getCareerJobBySlug, getCareerJobSlugs } from "@/lib/getCareerJobs";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";
import CareerDetail from "@/pages/CareerDetail";

export const revalidate = 0;

export async function generateStaticParams() {
  const slugs = await getCareerJobSlugs();
  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = true;

/**
 * @param {{ params: Promise<{ slug: string }> }} props
 */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [job, global] = await Promise.all([getCareerJobBySlug(slug), getGlobal()]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase
    ? `${siteBase}/career/${slug}/`
    : `/career/${slug}/`;

  if (!job) {
    return buildMetadataFromStrapi({
      strapiSeo: null,
      fallback: { title: "", description: "", canonical },
      siteDefaults,
      options: { absoluteTitle: false },
      extraSeoHead: resolveExtraSeoHeadFromView(job),
    });
  }

  return buildMetadataFromStrapi({
    strapiSeo: job.seo,
    fallback: {
      title: job.title ? `${job.title} | Careers` : "",
      description: job.objectives || "",
      canonical,
    },
    siteDefaults,
    options: { absoluteTitle: false },
    extraSeoHead: resolveExtraSeoHeadFromView(job),
  });
}

export default async function CareerJobDetailPage({ params }) {
  const { slug } = await params;
  const job = await requireCmsView(await getCareerJobBySlug(slug));

  return (
    <PageWithHeadExtras id={`career-${slug}`} view={job}>
      <CareerDetail job={job} slug={slug} />
    </PageWithHeadExtras>
  );
}
