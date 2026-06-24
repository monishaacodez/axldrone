import { requireCmsView } from "@/lib/cmsUnavailable";
import CaseStudyDetailView from "@/components/content-detail/CaseStudyDetailView";
import PageWithHeadExtras from "@/components/shared/PageWithHeadExtras";
import {
  getAllCaseStudySlugs,
  getCaseStudyBySlug,
} from "@/lib/getCaseStudyBySlug";
import { getGlobal } from "@/lib/getGlobal";
import { normalizeGlobal } from "@/lib/normalizeGlobal";
import { resolveExtraSeoHeadFromView } from "@/lib/pageHeadFields";
import { buildMetadataFromStrapi } from "@/lib/seo";
import { getSiteBaseUrl } from "@/lib/siteUrl";

export const revalidate = 0;

export async function generateStaticParams() {
  const slugs = await getAllCaseStudySlugs();
  return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = true;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [post, global] = await Promise.all([
    getCaseStudyBySlug(slug),
    getGlobal(),
  ]);
  const g = global?.data ?? normalizeGlobal({ data: {} });
  const siteDefaults = g?.seoDefaults ?? { title: "", description: "", image: "" };

  if (!post) {
    return { title: "Case Studies | AxlDrone" };
  }

  const siteBase = getSiteBaseUrl().replace(/\/$/, "");
  const canonical = siteBase
    ? `${siteBase}/case-studies/${slug}/`
    : `/case-studies/${slug}/`;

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

export default async function CaseStudyPostPage({ params }) {
  const { slug } = await params;
  const post = await requireCmsView(await getCaseStudyBySlug(slug));

  return (
    <PageWithHeadExtras id={`case-study-${slug}`} view={post}>
      <CaseStudyDetailView post={post} />
    </PageWithHeadExtras>
  );
}
