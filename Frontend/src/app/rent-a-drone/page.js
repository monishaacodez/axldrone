import RentDroneView from "@/components/rent-drone/RentDroneView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { getRentADroneData } from "@/lib/getRentADroneData";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";

export const revalidate = 0;

export async function generateMetadata() {
  const [view, global] = await Promise.all([getRentADroneData(), getGlobal()]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase ? `${siteBase}/rent-a-drone/` : "/rent-a-drone/";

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

export default async function RentADronePage() {
  const view = await requireCmsView(await getRentADroneData());

  return (
    <PageWithHeadExtras id="rent-a-drone" view={view}>
      <RentDroneView view={view} />
    </PageWithHeadExtras>
  );
}
