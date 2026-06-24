import BlogPageView from "@/components/content-listing/BlogPageView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { getBlogData } from "@/lib/getBlogData";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";

export async function generateMetadata() {
  const [view, global] = await Promise.all([getBlogData(), getGlobal()]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  return buildMetadataFromStrapi({
    strapiSeo: view?.seo,
    fallback: {
      title: view?.banner?.title || "Blogs",
      description: view?.banner?.lead || "",
    },
    siteDefaults,
    extraSeoHead: resolveExtraSeoHeadFromView(view),
  });
}

export default async function BlogPage() {
  const view = await requireCmsView(await getBlogData());

  return (
    <PageWithHeadExtras id="blog" view={view}>
      <BlogPageView view={view} />
    </PageWithHeadExtras>
  );
}
