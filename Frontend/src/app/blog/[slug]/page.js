import BlogDetailView from "@/components/content-detail/BlogDetailView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import { requireCmsView } from "@/lib/cmsUnavailable";
import { getAllBlogSlugs, getBlogBySlug } from "@/lib/getBlogBySlug";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";

export const revalidate = 0;

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = true;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [post, global] = await Promise.all([getBlogBySlug(slug), getGlobal()]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  if (!post) {
    return { title: "Blog | AxlDrone" };
  }

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase ? `${siteBase}/blog/${slug}/` : `/blog/${slug}/`;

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

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await requireCmsView(await getBlogBySlug(slug));

  return (
    <PageWithHeadExtras id={`blog-${slug}`} view={post}>
      <BlogDetailView post={post} />
    </PageWithHeadExtras>
  );
}
