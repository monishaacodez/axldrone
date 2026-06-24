import CaseStudyPageView from "@/components/content-listing/CaseStudyPageView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { getCaseStudyData } from "@/lib/getCaseStudyData";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";

export async function generateMetadata() {
  const [view, global] = await Promise.all([getCaseStudyData(), getGlobal()]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  return buildMetadataFromStrapi({
    strapiSeo: view?.seo,
    fallback: {
      title: view?.banner?.title || "Case Studies",
      description: view?.banner?.lead || "",
    },
    siteDefaults,
    extraSeoHead: resolveExtraSeoHeadFromView(view),
  });
}

export default async function CaseStudiesPage() {
  const view = await requireCmsView(await getCaseStudyData());
  return (
    <PageWithHeadExtras id="case-studies" view={view}>
      <CaseStudyPageView view={view} />
    </PageWithHeadExtras>
  );
}
