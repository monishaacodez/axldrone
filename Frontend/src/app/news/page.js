import NewsPageView from "@/components/content-listing/NewsPageView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { getNewsData } from "@/lib/getNewsData";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";

export async function generateMetadata() {
  const [view, global] = await Promise.all([getNewsData(), getGlobal()]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  return buildMetadataFromStrapi({
    strapiSeo: view?.seo,
    fallback: {
      title: view?.banner?.title || "News",
      description: view?.banner?.lead || "",
    },
    siteDefaults,
    extraSeoHead: resolveExtraSeoHeadFromView(view),
  });
}

export default async function NewsPage() {
  const view = await requireCmsView(await getNewsData());

  return (
    <PageWithHeadExtras id="news" view={view}>
      <NewsPageView view={view} />
    </PageWithHeadExtras>
  );
}
