import { requireCmsView } from "@/lib/cmsUnavailable";
import NewsDetailView from "@/components/content-detail/NewsDetailView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { getAllNewsSlugs, getNewsBySlug } from "@/lib/getNewsBySlug";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";

export const revalidate = 0;

export async function generateStaticParams() {
  const slugs = await getAllNewsSlugs();
  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = true;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [post, global] = await Promise.all([getNewsBySlug(slug), getGlobal()]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  if (!post) {
    return { title: "News | AxlDrone" };
  }

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase ? `${siteBase}/news/${slug}/` : `/news/${slug}/`;

  return buildMetadataFromStrapi({
    strapiSeo: post.seo,
    fallback: {
      title: post.bannerTitle || post.title || slug,
      description: post.bannerLead || post.excerpt || "",
      image: post.bannerImage || post.image || "",
      canonical,
    },
    siteDefaults,
    extraSeoHead: resolveExtraSeoHeadFromView(post),
  });
}

export default async function NewsArticlePage({ params }) {
  const { slug } = await params;
  const post = await requireCmsView(await getNewsBySlug(slug));

  return (
    <PageWithHeadExtras id={`news-${slug}`} view={post}>
      <NewsDetailView post={post} />
    </PageWithHeadExtras>
  );
}
