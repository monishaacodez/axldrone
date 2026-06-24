import CareerPageView from "@/components/career/CareerPageView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { getCareerData } from "@/lib/getCareerData";
import { getCareerJobs } from "@/lib/getCareerJobs";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";
export async function generateMetadata() {
  const [view, global] = await Promise.all([getCareerData(), getGlobal()]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase ? `${siteBase}/career/` : "/career/";

  return buildMetadataFromStrapi({
    strapiSeo: view?.seo,
    fallback: {
      title: view?.title || "",
      description: "",
      canonical,
    },
    siteDefaults,
    options: { absoluteTitle: false },
    keywords: view?.metaKeywords || "",
    extraSeoHead: resolveExtraSeoHeadFromView(view),
  });
}

export default async function CareerPage() {
  const [view, jobs] = await Promise.all([getCareerData(), getCareerJobs()]);

  return (
    <PageWithHeadExtras id="career" view={view}>
      <CareerPageView view={view} jobs={jobs} />
    </PageWithHeadExtras>
  );
}